file = open('10th.txt', 'r')
lines = file.readlines()


# part 1 
sum = 0 
current_cycle = 1 
x = 0
test_cycle = 40 

for line in lines:
    if line.strip():
        line = line.strip()

        if line.startswith('noop'):
            current_cycle += 1 
        if line.startswith('addx'):
            x += int (line.split(' ')[1])
            print(x)
            # print(x)
            current_cycle += 2 

        if current_cycle == test_cycle : 
            sum += current_cycle * x
            test_cycle = test_cycle + 40
            print("in here")
            print(test_cycle)

        # print(current_cycle)


print(sum)