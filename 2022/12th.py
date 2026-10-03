file = open('10th.txt', 'r')
lines = file.readlines()


# part 1 
sum = 0 
for line in lines:
    if line.strip():
        line = line.strip()