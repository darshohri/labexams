/*
 * 8. Selection Sort
 * Description: Repeatedly select the smallest remaining element and place it in its correct position.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i, j, min, temp;
    int comp = 0, swaps = 0;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter elements:\n");

    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    for(i = 0; i < n - 1; i++)
    {
        min = i;

        for(j = i + 1; j < n; j++)
        {
            comp++;

            if(a[j] < a[min])
                min = j;
        }

        if(min != i)
        {
            temp = a[i];
            a[i] = a[min];
            a[min] = temp;

            swaps++;
        }
    }

    printf("Sorted array:\n");

    for(i = 0; i < n; i++)
        printf("%d ", a[i]);

    printf("\nComparisons = %d", comp);
    printf("\nSwaps = %d", swaps);

    return 0;
}
