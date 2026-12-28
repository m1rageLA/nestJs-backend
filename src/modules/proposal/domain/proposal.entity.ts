export class Proposal {
    constructor(
        public readonly id: number,
        private title: string,
        private body: string,
    ) {
        this.validateTextValue(title),
        this.validateTextValue(body)
    }

    public getTitle(): string {
        return this.title;
    }
    
    public getBody(): string {
        return this.body;
    }

    public create(): void {
        // some logic to publish proposal
    }
    public sign(): void {
        // some logic to sign proposal
    }
    
    private validateTextValue(value: string): void {
        if (value.trim().length <= 0) {
            throw new Error(`Value/title cannot be empty`);
        }
    }
} 