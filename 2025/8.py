import math

def part_1(file_path):
    result = 0
    try: 
        with open(file_path, "r", encoding="utf-8") as file:
            for line in file:
                coordinates = list(line.split(","))

                if(len(coordinates) == 3):
                    x,y,z = coordinates[0], coordinates[1], coordinates[2]
                    print(x, y, z)
                else:
                    print("Malformed coordinates")
        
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
    file_path = "8.txt"
    print("Part 8")
    print(f"Result: {part_1(file_path)}")
    print("Part 2")
    print(f"Result: {part_2(file_path)}")


