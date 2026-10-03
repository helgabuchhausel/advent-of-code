export interface ChallengeFiles {
    md: string;
    py: string;
    txt?: string;
}

export interface Challenge {
    id: number;
    title: string;
    files: ChallengeFiles;
}
