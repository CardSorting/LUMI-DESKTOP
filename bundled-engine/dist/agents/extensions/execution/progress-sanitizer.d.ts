/**
 * Produces single-line, bounded UI text while removing common credential forms.
 * Progress text is an observability surface and must be treated like a log sink.
 */
export declare function sanitizeProgressText(value: string, maxLength: number): string;
