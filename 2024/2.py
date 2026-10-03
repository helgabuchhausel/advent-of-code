def is_safe_report(levels):
    diffs = [levels[i+1] - levels[i] for i in range(len(levels)-1)]
    is_increasing = all(1 <= d <= 3 for d in diffs)
    is_decreasing = all(-3 <= d <= -1 for d in diffs)
    return is_increasing or is_decreasing

def part_1(file_path):
    try:
        safe_reports = 0
        with open(file_path, "r") as file:
            for line in file:
                levels = list(map(int, line.strip().split()))

                # Calculate differences between adjacent elements
                diffs = [levels[i+1] - levels[i] for i in range(len(levels)-1)]

                # Rule A: All differences must be between 1 and 3 (Increasing)
                # OR
                # Rule B: All differences must be between -3 and -1 (Decreasing)
                is_increasing = all(1 <= d <= 3 for d in diffs)
                is_decreasing = all(-3 <= d <= -1 for d in diffs)

                if is_increasing or is_decreasing:
                    safe_reports += 1

    except FileNotFoundError:
        print("File not found. Please ensure '2.txt' exists in the same directory.")
    except PermissionError:
        print("Permission denied when trying to read '2.txt'.")
    except Exception as e:
        print(f"An error occurred: {e}")
    return safe_reports


def part_2(file_path):
    safe_count = 0
    try:
        with open(file_path, "r") as file:
            for line in file:
                levels = list(map(int, line.strip().split()))

                if is_safe_report(levels):
                    safe_count += 1
                else:
                    for i in range(len(levels)):
                        modified_levels = levels[:i] + levels[i+1:]
                        
                        if is_safe_report(modified_levels):
                            safe_count += 1
                            break
        return safe_count
    except FileNotFoundError:
        print("File not found. Please ensure '2.txt' exists in the same directory.")
    except PermissionError:
        print("Permission denied when trying to read '2.txt'.")
    except Exception as e:
        print(f"An error occurred: {e}")


file_path = "2.txt"
if __name__ == "__main__":
    print(f"{part_1(file_path)}")
    print(f"{part_2(file_path)}")