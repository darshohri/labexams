/*
 * 15. Digit Recursion
 * Description: Calculate the sum of digits, reverse a number and count its digits using recursion.
 */

#include <stdio.h>

int sum(int n)
{
    if(n == 0)
        return 0;

    return n % 10 + sum(n / 10);
}

int reverse(int n, int rev)
{
    if(n == 0)
        return rev;

    return reverse(n / 10, rev * 10 + n % 10);
}

int digits(int n)
{
    if(n < 10)
        return 1;

    return 1 + digits(n / 10);
}

int main()
{
    int n;

    printf("Enter a positive number: ");
    scanf("%d", &n);

    if(n < 0)
    {
        printf("Invalid input");
        return 0;
    }

    printf("Sum of digits = %d\n", sum(n));
    printf("Reverse = %d\n", reverse(n, 0));
    printf("Number of digits = %d", digits(n));

    return 0;
}
