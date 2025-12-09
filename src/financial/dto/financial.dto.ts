import { IsEnum, IsNumber, IsString, IsOptional } from 'class-validator';

export class CreateDueDto {
    title: string;
    amount: number;
    deadline?: Date;
}

export class CreateTransactionDto {
    amount: number;
    type: 'DUE' | 'DONATION' | 'FINE';
    referenceCode: string;
}
