import itertools

def part_1(file_path):
    result = 0
    word = "XMAS"
    try:
        with open(file_path, "r") as file:
            grid = [line.strip() for line in file.readlines]
                
        rows = len(grid)
        if rows == 0:
            print("Empty file")
        else: 
            cols = len(grid[0])
            word_len = len(word)
            directions = list(itertools.product(range(-1, 2), repeat=2))
            
            directions.remove((0,0))
        
            for r in range(rows):
                for c in range(cols):
                    if grid[r][c] != word[0]:
                        continue
                
                for dr, dc in directions:
                    match = True
                    for i in range(1, word_len):
                        nr, nc = r + i * dr, c +i *dc 
                        if not(0 <= nr < rows and 0 <= nc < cols) or grid[nr][nc] != word[i]:
                            match = False
                            break

                    if match: 
                        return f"Found '{word}' starting at ({r}, {c}) going direction ({dr}, {dc})"

    except FileNotFoundError:
        print(f"File not found. Please ensure {file_path} exists in the same directory.")
    except PermissionError:
        print(f"Permission denied when trying to read {file_path}.")
    except Exception as e:
        print(f"An error occurred: {e}")
    return result


def part_2(file_path):
    result = 0
    is_enabled = False
    try:
        with open(file_path, "r") as file:
            for line in file:
                line = line.strip()

    except FileNotFoundError:
        print(f"File not found. Please ensure {file_path} exists in the same directory.")
    except PermissionError:
        print(f"Permission denied when trying to read {file_path}.")
    except Exception as e:
        print(f"An error occurred: {e}")
    return result

file_path = "4.txt"
if __name__ == "__main__":
    print(f"{part_1(file_path)}")
    print(f"{part_2(file_path)}")