-- Add connection column to itinerary table
ALTER TABLE itinerary 
ADD COLUMN connection TEXT;

-- Add comment to document the column
COMMENT ON COLUMN itinerary.connection IS 'Connection information between POD and closing';
