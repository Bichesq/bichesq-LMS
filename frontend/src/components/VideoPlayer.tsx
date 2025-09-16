'use client';

import ReactPlayer from 'react-player';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';

interface VideoPlayerProps {
  lessonId: string;
  videoUrl: string;
}

export default function VideoPlayer({ lessonId, videoUrl }: VideoPlayerProps) {
  const { user } = useAuth();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (user) {
      // Load last progress
      supabase
        .from('progress')
        .select('last_position')
        .eq('user_id', user.id)
        .eq('lesson_id', lessonId)
        .single()
        .then(({ data }) => {
          if (data) setProgress(data.last_position);
        });
    }
  }, [user, lessonId]);

  const handleProgress = (progress: { played: number; playedSeconds: number; loaded: number; loadedSeconds: number }) => {
    setProgress(progress.played);
    if (user) {
      supabase
        .from('progress')
        .upsert({
          user_id: user.id,
          lesson_id: lessonId,
          last_position: progress.played,
          completed: progress.played > 0.9, // 90% watched
        });
    }
  };

  return (
    <ReactPlayer
      url={videoUrl}
      controls
      onProgress={handleProgress}
      progressInterval={1000}
    />
  );
}