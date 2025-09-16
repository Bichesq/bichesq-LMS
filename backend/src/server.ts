import express from 'express';
import cors from 'cors';
import courses from './routes/courses';
import progress from './routes/progress';

const app = express();

const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('LMS Backend API');
});

app.use('/api/courses', courses);
app.use('/api/progress', progress);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});