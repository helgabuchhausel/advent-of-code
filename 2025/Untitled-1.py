def solve_memory_safe(file_path):
    ranges = []
    
    # Flag to track which part of the file we are reading
    reading_ranges = True
    
    fresh_count = 0

    try:
        with open(file_path, 'r') as f:
            for line in f:
                line = line.strip()
                
                # 1. Detect the switch (empty line)
                if not line:
                    if reading_ranges:
                        reading_ranges = False
                        # OPTIMIZATION: Merge ranges once we are done reading them.
                        # This reduces the number of checks we do later.
                        ranges = merge_intervals(ranges)
                        print(f"Ranges merged. Checking IDs against {len(ranges)} intervals...")
                    continue

                # 2. Process Ranges (Phase 1)
                if reading_ranges:
                    try:
                        start, end = map(int, line.split('-'))
                        ranges.append((start, end))
                    except ValueError:
                        print(f"Skipping malformed range: {line}")

                # 3. Process IDs (Phase 2)
                else:
                    try:
                        candidate_id = int(line)
                        # Check if the ID falls into ANY valid range
                        # This uses virtually 0 memory regardless of how big the numbers are.
                        is_fresh = any(start <= candidate_id <= end for start, end in ranges)
                        
                        if is_fresh:
                            fresh_count += 1
                            
                    except ValueError:
                        print(f"Skipping malformed ID: {line}")

        print(f"Final Count: {fresh_count} available ingredients are fresh.")

    except FileNotFoundError:
        print("File missing.")

def merge_intervals(intervals):
    """
    Takes a list of (start, end) tuples and merges overlaps.
    e.g., [(1,5), (2,6), (8,10)] -> [(1,6), (8,10)]
    """
    if not intervals:
        return []

    # Sort by start time. Critical for merging logic.
    intervals.sort(key=lambda x: x[0])
    
    merged = [intervals[0]]
    
    for current_start, current_end in intervals[1:]:
        last_start, last_end = merged[-1]
        
        # If the current range starts before (or exactly when) the last one ends
        # we have an overlap. Extend the last range.
        if current_start <= last_end + 1: # +1 handles adjacent ranges like 3-5 and 6-10
            merged[-1] = (last_start, max(last_end, current_end))
        else:
            merged.append((current_start, current_end))
            
    return merged

# Run it
solve_memory_safe('5.txt')