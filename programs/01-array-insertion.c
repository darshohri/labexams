/*
 * 1. Array Insertion
 * Description: Insert an element at a user-specified position in an array.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i, pos, value;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter array elements:\n");
    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    printf("Enter position and value: ");
    scanf("%d%d", &pos, &value);

    if(pos < 1 || pos > n + 1 || n >= 100)
    {
        printf("Invalid position");
    }
    else
    {
        for(i = n; i >= pos; i--)
            a[i] = a[i - 1];

        a[pos - 1] = value;
        n++;

        printf("Updated array:\n");

        for(i = 0; i < n; i++)
            printf("%d ", a[i]);
    }

    return 0;
}
