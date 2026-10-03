file = open('4th.txt', 'r')
lines = file.readlines()


# part 1 
sum = 0 
for line in lines:
    if line.strip():
        line = line.strip()
        # split line
        first_elf, second_elf = line.split(',')
        first_elf_start, first_elf_end = first_elf.split('-')
        second_elf_start, second_elf_end = second_elf.split('-')
        first_elf_start, first_elf_end = int(first_elf_start), int(first_elf_end)
        second_elf_start, second_elf_end = int(second_elf_start), int(second_elf_end)
        #create range
        first = range(int(first_elf_start), int(first_elf_end)+1)
        second = range(int(second_elf_start), int(second_elf_end)+1)
        
        # full overlap check 
        if (first_elf_start in second and first_elf_end in second) or (second_elf_start in first and second_elf_end in first):
            sum +=1 
            print(line)


print (sum)
def overlap(start1, end1, start2, end2):
    """Does the range (start1, end1) overlap with (start2, end2)?"""
    return end1 >= start2 and end2 >= start1



# part 2
sum2 = 0 
for line in lines:
    if line.strip():
        line = line.strip()
        # split line
        first_elf, second_elf = line.split(',')
        first_elf_start, first_elf_end = first_elf.split('-')
        second_elf_start, second_elf_end = second_elf.split('-')
        first_elf_start, first_elf_end = int(first_elf_start), int(first_elf_end)
        second_elf_start, second_elf_end = int(second_elf_start), int(second_elf_end)
        # overlap check
        if (overlap(first_elf_start, first_elf_end, second_elf_start, second_elf_end)):
            sum2 += 1

print(sum2)
