#include <stdio.h>
#include <ctype.h>
#include <string.h>

// Encrypt the plain text
void encrypt(char *text, int shift) {
    for (int i = 0; text[i] != '\0'; i++) {
        char ch = text[i];

        if (isalpha(ch)) {  
            char base = isupper(ch) ? 'A' : 'a';
            ch = (ch - base + shift) % 26 + base;
        }

        text[i] = ch;
    }
}

// Decrypt the plain text
void decrypt(char *text, int shift) {
    encrypt(text, 26 - (shift % 26));  
}

// Menu function to handle encryption/decryption
void processCaesarCipher(int choice) {
    char message[1000];
    int shift;

    getchar(); 

    printf("Enter your message: ");
    fgets(message, sizeof(message), stdin);

    size_t len = strlen(message);
    if (len > 0 && message[len - 1] == '\n') {
        message[len - 1] = '\0';
    }

    printf("Enter shift value (number only): ");
    while (scanf("%d", &shift) != 1) {
        printf("Invalid input! Please enter a valid number: ");
        while (getchar() != '\n'); 
    }

    char result[1000];
    strcpy(result, message);

    if (choice == 1) {
        encrypt(result, shift);
        printf("\nEncrypted Message: %s\n", result);
    } 
    else if (choice == 2) {
        decrypt(result, shift);
        printf("\nDecrypted Message: %s\n", result);
    } 
    else {
        printf("\nInvalid option. Please choose 1 or 2.\n");
    }
}

int main() {
    int choice;

    printf("=== Caesar Cipher ===\n");
    printf("1. Encrypt Message\n");
    printf("2. Decrypt Message\n");
    printf("Enter your choice: ");
    scanf("%d", &choice);

    processCaesarCipher(choice);

    return 0;
}
