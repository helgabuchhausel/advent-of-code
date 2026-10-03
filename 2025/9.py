import re
import itertools

def part_1(file_path):
    points = []
    
    try:
        with open(file_path, 'r') as f:
            for line in f:
                if line.strip():
                    parts = line.strip().split(',')
                    points.append((int(parts[0]), int(parts[1])))
    except FileNotFoundError:
        print("File not found.")
        return 0

    if len(points) < 2:
        return 0

    max_area = 0


    for p1, p2 in itertools.combinations(points, 2):
        x1, y1 = p1
        x2, y2 = p2
        

        width = abs(x1 - x2) + 1
        height = abs(y1 - y2) + 1
        
        area = width * height
        
        if area > max_area:
            max_area = area

    return max_area


def part_2(file_path): 
    points = []
    
    try:
        with open(file_path, 'r') as f:
            for line in f:
                if line.strip():
                    parts = line.strip().split(',')
                    points.append((int(parts[0]), int(parts[1])))
    except FileNotFoundError:
        print("File not found.")
        return 0

    if len(points) < 2:
        return 0
    
    


if __name__ == "__main__":
    file_path = "9.txt"
    print("Part 1")
    print(f"Result: {part_1(file_path)}")
    print("Part 2")
    print(f"Result: {part_2(file_path)}")


