import re 
def part_1(file_path):
    result = 0
    try:
        with open(file_path, "r") as file:
            for line in file:
                line = line.strip()
                pattern = r"mul\((\d{1,3}),(\d{1,3})\)"
                matches = re.findall(pattern, line)
                for num1, num2 in matches:
                    product = int(num1) * int(num2)
                    result += product
    except FileNotFoundError:
        print("File not found. Please ensure '2.txt' exists in the same directory.")
    except PermissionError:
        print("Permission denied when trying to read '2.txt'.")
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
                pattern = r"mul\((\d{1,3}),(\d{1,3})\)|(do\(\))|(don't\(\))"
                for match in re.finditer(pattern, line):
                    x, y, do_instr, dont_instr = match.groups()
                    if do_instr:
                        is_enabled = True
                    elif dont_instr:
                        is_enabled = False
                    elif x and y:
                        if is_enabled:
                            product = int(x) * int(y)
                            result += product
    except FileNotFoundError:
        print(f"File not found. Please ensure {file_path} exists in the same directory.")
    except PermissionError:
        print(f"Permission denied when trying to read {file_path}.")
    except Exception as e:
        print(f"An error occurred: {e}")
    return result

file_path = "3.txt"
if __name__ == "__main__":
    print(f"{part_1(file_path)}")
    print(f"{part_2(file_path)}")