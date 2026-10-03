file = open('calories.txt', 'r')
lines = file.readlines()

current_sum = 0
current_max = 0

for line in lines:
    if line.strip():
        current_sum += int(line.strip())
    else:
        if current_sum > current_max:
            current_max = current_sum
        current_sum = 0

print(current_max)

# part 2

current_sum = 0
sums = []

for line in lines:
    if line.strip():
        current_sum += int(line.strip())
    else:
        sums.append(current_sum)
        current_sum = 0

print(sorted(sums)[-1] + sorted(sums)[-2] + sorted(sums)[-3])
