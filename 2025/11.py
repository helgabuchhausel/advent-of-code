import re

def part_1(file_path):
    result = 0
    try: 
        with open(file_path, "r", encoding="utf-8") as file:
            grid = [list(line.strip()) for line in file if line.strip()]
        
    except FileNotFoundError:
        print(f"The file file_path has vanished into the void")
        return 0
    except PermissionError:
        print(f"You lack authority to view file_path")
        return 0 
     
    return result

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
    file_path = "11.txt"
    print("Part 1")
    print(f"Result: {part_1(file_path)}")
    print("Part 2")
    print(f"Result: {part_2(file_path)}")


