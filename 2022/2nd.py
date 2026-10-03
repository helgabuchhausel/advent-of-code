with open('rock_paper_scissors.txt', 'r') as f:
    data = f.read()
f.close()

data = data.splitlines()
score_list = {'rock':1,'paper':2,'scissors':3,'win':6,'draw':3,'lose':0} 
score1 = 0
score2 = 0

# Part 1 
def outcome_p1(elf_choice, player_choice):
	if elf_choice == "A":
		if player_choice == "X": return score_list['draw']
		elif player_choice == "Y": return score_list['win'] 
		else: return score_list['lose']
	elif elf_choice == "B":
		if player_choice == "X": return score_list['lose']
		elif player_choice == "Y": return score_list['draw'] 
		else: return score_list['win']
	else:
		if player_choice == "X": return score_list['win']
		elif player_choice == "Y": return score_list['lose'] 
		else: return score_list['draw']

for key in range(0,len(data)):
	if data[key][2] == "X":
		score1 += score_list['rock']
		score1 += outcome_p1(data[key][0],data[key][2])
	elif data[key][2] == "Y":
		score1 += score_list['paper']
		score1 += outcome_p1(data[key][0],data[key][2])
	else:
		score1 += score_list['scissors']
		score1 += outcome_p1(data[key][0],data[key][2])

print(score1)


'Choice values, Rock = 1, Paper = 2, Scissors = 3'
lose_list = {'A':3,'B':1,'C':2}
win_list = {'A':2,'B':3,'C':1}
draw_list = {'A':1,'B':2,'C':3}

def outcome_p2(elf_choice, player_choice):
	if player_choice == "X": return score_list['lose'] + lose_list[elf_choice]
	elif player_choice == "Y": return score_list['draw'] + draw_list[elf_choice]
	else: return score_list['win'] + win_list[elf_choice]

for key in range(0,len(data)):
	if data[key][2] == "X":
		score2 += outcome_p2(data[key][0],data[key][2])
	elif data[key][2] == "Y":
		score2 += outcome_p2(data[key][0],data[key][2])
	else:
		score2 += outcome_p2(data[key][0],data[key][2])

print(score2)