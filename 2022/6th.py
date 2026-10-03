file = open('6th.txt', 'r')
lines = file.readlines()


def find_marker(line, size):
    start = 0
    end = size
    line = line.strip()
    for i in range(0, len(line)):
        start += 1
        end += 1 
        if len(set(line[start:end])) == size:
            print(end)
            break

# part 1 
# part 2 
for line in lines:
    find_marker(line, 4)
    find_marker(line, 14)