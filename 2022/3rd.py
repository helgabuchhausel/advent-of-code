file = open('rucksack.txt', 'r')
lines = file.readlines()


def convert(char):
    if char.isupper():
        return ord(char) - 38
    else:
        return ord(char) - 96


#part 1
sum = 0
for line in lines:
    if line.strip():
        # split
        first_item, second_item = line[:len(line)//2], line[len(line)//2:]
        # compare
        common_character = set(first_item).intersection(second_item)
        # convert to number
        sum += convert(list(common_character)[0])

print(sum)


# part 2
sum2 = 0
for index in range(len(lines)):
    # group by 3 line
    if (index + 1) % 3 == 0:
        first_line = lines[index-2].strip()
        second_line = lines[index-1].strip()
        third_line = lines[index].strip()
        # find common char
        common_char = set(first_line) & set(second_line) & set(third_line)
        # convert to number
        sum2 += convert(list(common_char)[0])

print(sum2)
