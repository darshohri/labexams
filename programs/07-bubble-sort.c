/*
 * 7. Bubble Sort
 * Description: Sort elements in ascending order by repeatedly comparing neighbouring elements and swapping them.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i, j, temp;
    int comp = 0, swaps = 0;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter elements:\n");

    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    for(i = 0; i < n - 1; i++)
    {
        for(j = 0; j < n - 1 - i; j++)
        {
            comp++;

            if(a[j] > a[j + 1])
            {
                temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;

                swaps++;
            }
        }
    }

    printf("Sorted array:\n");

    for(i = 0; i < n; i++)
        printf("%d ", a[i]);

    printf("\nComparisons = %d", comp);
    printf("\nSwaps = %d", swaps);

    return 0;
}
