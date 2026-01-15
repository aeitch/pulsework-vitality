-- Fix profiles policy to only allow authenticated users to view
DROP POLICY "Users can view all profiles" ON public.profiles;
CREATE POLICY "Authenticated users can view profiles" ON public.profiles 
FOR SELECT TO authenticated USING (true);

-- Fix leaderboard policy to properly check authentication
DROP POLICY "Authenticated users can view leaderboard" ON public.leaderboard_points;
CREATE POLICY "Authenticated users can view leaderboard" ON public.leaderboard_points 
FOR SELECT TO authenticated USING (true);