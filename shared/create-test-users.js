const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

// Read environment variables
require('dotenv').config({ path: '../backend/.env' });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase environment variables in backend/.env');
  console.error('Make sure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const testUsers = [
  {
    email: 'student@lms.com',
    password: 'password123',
    role: 'student',
    name: 'Test Student'
  },
  {
    email: 'instructor@lms.com',
    password: 'password123',
    role: 'instructor',
    name: 'Test Instructor'
  },
  {
    email: 'admin@lms.com',
    password: 'password123',
    role: 'admin',
    name: 'Test Admin'
  }
];

async function createTestUsers() {
  console.log('Creating test users...');

  for (const userData of testUsers) {
    try {
      console.log(`Creating user: ${userData.email}`);

      // Create user in auth
      const { data: authData, error: authError } = await supabase.auth.admin.createUser({
        email: userData.email,
        password: userData.password,
        email_confirm: true, // Auto-confirm email
        user_metadata: {
          name: userData.name
        }
      });

      if (authError) {
        console.error(`Error creating auth user ${userData.email}:`, authError.message);
        continue;
      }

      if (authData.user) {
        // Create user profile in users table
        const { error: profileError } = await supabase
          .from('users')
          .insert({
            id: authData.user.id,
            role: userData.role,
            profile: {
              name: userData.name
            }
          });

        if (profileError) {
          console.error(`Error creating profile for ${userData.email}:`, profileError.message);
        } else {
          console.log(`✅ Successfully created user: ${userData.email} (${userData.role})`);
        }
      }
    } catch (error) {
      console.error(`Unexpected error creating ${userData.email}:`, error.message);
    }
  }

  console.log('\n🎉 Test users creation completed!');
  console.log('\nYou can now login with:');
  testUsers.forEach(user => {
    console.log(`- ${user.email} / ${user.password} (${user.role})`);
  });
}

createTestUsers();