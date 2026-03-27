/*
  # Financial Digital Twin Simulator Database Schema

  ## Overview
  This migration creates the database structure for the FinTwin financial simulator application.

  ## New Tables
  
  ### `user_profiles`
  - `id` (uuid, primary key) - Unique user identifier
  - `email` (text, unique) - User email address
  - `full_name` (text) - User's full name
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `financial_scenarios`
  - `id` (uuid, primary key) - Unique scenario identifier
  - `user_id` (uuid, foreign key) - Reference to user_profiles
  - `name` (text) - Scenario name (e.g., "Spend", "Invest", "Save")
  - `monthly_salary` (numeric) - User's monthly income
  - `monthly_expenses` (numeric) - User's monthly expenses
  - `loan_amount` (numeric) - Optional loan amount
  - `interest_rate` (numeric) - Interest rate percentage
  - `time_period_years` (integer) - Simulation time period
  - `scenario_type` (text) - Type: 'spend', 'invest', 'save'
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `simulation_results`
  - `id` (uuid, primary key) - Unique result identifier
  - `scenario_id` (uuid, foreign key) - Reference to financial_scenarios
  - `year` (integer) - Year in projection
  - `net_worth` (numeric) - Calculated net worth
  - `savings` (numeric) - Total savings
  - `created_at` (timestamptz) - Calculation timestamp

  ## Security
  - Enable RLS on all tables
  - Add policies for authenticated users to manage their own data
*/

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  full_name text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create financial_scenarios table
CREATE TABLE IF NOT EXISTS financial_scenarios (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES user_profiles(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT 'My Scenario',
  monthly_salary numeric NOT NULL DEFAULT 0,
  monthly_expenses numeric NOT NULL DEFAULT 0,
  loan_amount numeric DEFAULT 0,
  interest_rate numeric DEFAULT 10,
  time_period_years integer DEFAULT 5,
  scenario_type text NOT NULL DEFAULT 'save',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE financial_scenarios ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own scenarios"
  ON financial_scenarios FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own scenarios"
  ON financial_scenarios FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own scenarios"
  ON financial_scenarios FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own scenarios"
  ON financial_scenarios FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create simulation_results table
CREATE TABLE IF NOT EXISTS simulation_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  scenario_id uuid REFERENCES financial_scenarios(id) ON DELETE CASCADE,
  year integer NOT NULL,
  net_worth numeric NOT NULL DEFAULT 0,
  savings numeric NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE simulation_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own simulation results"
  ON simulation_results FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM financial_scenarios
      WHERE financial_scenarios.id = simulation_results.scenario_id
      AND financial_scenarios.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create own simulation results"
  ON simulation_results FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM financial_scenarios
      WHERE financial_scenarios.id = simulation_results.scenario_id
      AND financial_scenarios.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own simulation results"
  ON simulation_results FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM financial_scenarios
      WHERE financial_scenarios.id = simulation_results.scenario_id
      AND financial_scenarios.user_id = auth.uid()
    )
  );

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_scenarios_user_id ON financial_scenarios(user_id);
CREATE INDEX IF NOT EXISTS idx_simulation_results_scenario_id ON simulation_results(scenario_id);