import { VALIDATION } from './constants';

/**
 * Valida una dirección de correo electrónico
 */
export const isEmail = (value: string): boolean => {
    return VALIDATION.EMAIL_REGEX.test(value);
};

/**
 * Valida una contraseña
 */
export const isValidPassword = (value: string): boolean => {
    return value.length >= VALIDATION.PASSWORD_MIN_LENGTH;
};

/**
 * Valida un número de teléfono
 */
export const isValidPhoneNumber = (value: string): boolean => {
    return VALIDATION.PHONE_REGEX.test(value);
};

/**
 * Valida que un valor no esté vacío
 */
export const isNotEmpty = (value: string): boolean => {
    return value.trim().length > 0;
};

/**
 * Valida que un número esté dentro de un rango
 */
export const isInRange = (value: number, min: number, max: number): boolean => {
    return value >= min && value <= max;
};

/**
 * Valida que un archivo tenga una extensión permitida
 */
export const isValidFileType = (fileName: string, allowedTypes: string[]): boolean => {
    const extension = '.' + fileName.split('.').pop()?.toLowerCase();
    return allowedTypes.includes(extension);
};

/**
 * Valida que un archivo no exceda el tamaño máximo
 */
export const isValidFileSize = (fileSize: number, maxSize: number): boolean => {
    return fileSize <= maxSize;
};

/**
 * Valida una URL
 */
export const isValidUrl = (value: string): boolean => {
    try {
        new URL(value);
        return true;
    } catch {
        return false;
    }
};
