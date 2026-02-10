import { format, formatDistanceToNow, parseISO, isValid } from 'date-fns';
import { es } from 'date-fns/locale';

/**
 * Formatea una fecha a formato local español
 */
export const formatDate = (date: Date | string, formatStr: string = 'dd/MM/yyyy'): string => {
    try {
        const dateObj = typeof date === 'string' ? parseISO(date) : date;
        if (!isValid(dateObj)) return 'Fecha inválida';
        return format(dateObj, formatStr, { locale: es });
    } catch {
        return 'Fecha inválida';
    }
};

/**
 * Formatea una fecha a formato relativo (hace X tiempo)
 */
export const formatRelativeTime = (date: Date | string): string => {
    try {
        const dateObj = typeof date === 'string' ? parseISO(date) : date;
        if (!isValid(dateObj)) return 'Fecha inválida';
        return formatDistanceToNow(dateObj, { addSuffix: true, locale: es });
    } catch {
        return 'Fecha inválida';
    }
};

/**
 * Formatea una cantidad monetaria a formato de moneda
 */
export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
    return new Intl.NumberFormat('es-US', {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);
};

/**
 * Formatea un número a formato decimal
 */
export const formatNumber = (value: number, decimals: number = 0): string => {
    return new Intl.NumberFormat('es-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    }).format(value);
};

/**
 * Trunca un texto a una longitud máxima
 */
export const truncateText = (text: string, maxLength: number): string => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
};

/**
 * Capitaliza la primera letra de una cadena
 */
export const capitalize = (str: string): string => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Formatea el tamaño de un archivo
 */
export const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};
