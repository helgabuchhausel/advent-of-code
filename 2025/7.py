def part_1(file_path):
    total_splits = 0
    
    try:
        with open(file_path, "r", encoding="utf-8") as file:
            lines = file.read().splitlines()

        current_beams = set()


        if lines:
            start_index = lines[0].find('S')
            if start_index != -1:
                current_beams.add(start_index)

        for line in lines[1:]:
            next_beams = set()
            
            if not current_beams:
                break

            for x in current_beams:
                if x < 0 or x >= len(line):
                    continue
                
                char = line[x]
                
                if char == '^':
                    total_splits += 1
                    next_beams.add(x - 1)
                    next_beams.add(x + 1)                    
                elif char == '.':
                    next_beams.add(x)

            current_beams = next_beams

        return total_splits

    except FileNotFoundError:
        print(f"The file {file_path} has vanished into the void")
        return 0
    except PermissionError:
        print(f"You lack authority to view {file_path}")
        return 0 

# Usage
# print(part_1("input.txt"))
def part_2(file_path): 
    result = 0
    try:
        # Load the Grid
        with open(file_path, 'r') as f:
            grid = [list(line.strip()) for line in f if line.strip()]
        
        return result
    except FileNotFoundError:
        print(f"The file file_path has vanished into the void")
        return 0
    except PermissionError:
        print(f"You lack authority to view file_path")
        return 0 


if __name__ == "__main__":
    file_path = "7.txt"
    print("Part 1")
    print(f"Result: {part_1(file_path)}")
    print("Part 2")
    print(f"Result: {part_2(file_path)}")


