import operator

def part_1(file_path):
    result = 0
    try: 
        with open(file_path, "r", encoding="utf-8") as file:
            lines = file.readlines()

        op_map ={
            '+': operator.add,
            '*': operator.mul,
            '-': operator
        }

        ops = lines[len(lines)-1].split()
        executable_ops = [op_map[symbol] for symbol in ops]

        result_values = []

        for op in executable_ops:
            if op == operator.mul:    
                result_values.append(1)
            else:
                result_values.append(0)

        for line in lines:
            try:
                items = list(map(int, line.split()))
                if(len(items) != len(executable_ops)):
                    print(f"Skipping mismatched line: {line}")
                    continue
                for j, item in enumerate(items):
                    func = executable_ops[j]
                    result_values[j] = func(result_values[j], item)
            except ValueError:
                if line != lines[len(lines)-1]:
                    print(f"Value error: {line}")
            
        return sum(result_values)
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
        with open(file_path, 'r') as f:
            return ""
    except FileNotFoundError:
        print(f"The file file_path has vanished into the void")
        return 0
    except PermissionError:
        print(f"You lack authority to view file_path")
        return 0 
    return result


if __name__ == "__main__":
    file_path = "6.txt"
    print("Part 1")
    print(f"Result: {part_1(file_path)}")
    print("Part 2")
    print(f"Result: {part_2(file_path)}")


