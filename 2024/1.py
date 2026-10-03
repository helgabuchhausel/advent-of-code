from collections import Counter

def part_1(file_path):
    total_distance = 0
    try:
        with open(file_path, "r") as file:
            left_list, right_list = [], []
            # Split lines and populate lists
            for i, line in  enumerate(file, 1):
                try:
                    left_list.append(int(line.split("   ")[0]))
                    right_list.append(int(line.split("   ")[1]))
                except ValueError:
                    print(f"Line {i} is not properly formatted: '{line.strip()}'") 
            # Sort both lists  
            left_list.sort()
            right_list.sort()

            # Calculate distance
            for i in range(len(left_list)):
                distance = abs(left_list[i] - right_list[i])
                total_distance += distance
    
    except FileNotFoundError:
        print("File not found. Please ensure '1.txt' exists in the same directory.")
    except PermissionError:
        print("Permission denied when trying to read '1.txt'.") 
    except Exception as e:
        print(f"An error occurred: {e}")


    return total_distance


def part_2(file_path):
    similarity_score = 0
    try:
        with open(file_path, "r") as file:
            left_list, right_list = [], []
            # Split lines and populate lists
            for i, line in  enumerate(file, 1):
                try:
                    left_list.append(int(line.split("   ")[0]))
                    right_list.append(int(line.split("   ")[1]))
                except ValueError:
                    print(f"Line {i} is not properly formatted: '{line.strip()}'") 
                    
            #  Get unique elements from left_list
            unique_left_list = list(set(left_list))

            # Count occurrences in right_list
            right_counts = Counter(right_list)

            # Calculate similarity score
            similarity_score = sum(num * right_counts[num] for num in left_list)

    
    except FileNotFoundError:
        print("File not found. Please ensure '1.txt' exists in the same directory.")
    except PermissionError:
        print("Permission denied when trying to read '1.txt'.") 
    except Exception as e:
        print(f"An error occurred: {e}")

    return similarity_score

if __name__ == "__main__":
    print(part_1("1.txt"))
    print(part_2("1.txt"))
    