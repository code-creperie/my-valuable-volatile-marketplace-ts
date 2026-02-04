// src/viewmodel/dto/ProductDTO.ts
import { CommentDTO } from './CommentDTO';

export interface ProductDTO {
    readonly id: number;
    readonly name: string;
    readonly description: string;
    readonly formattedPrice: string;  // Pre-formatted for display
    readonly comments: CommentDTO[];
}