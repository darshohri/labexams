/*
 * 35. Min Heapify
 * Description: Converts a binary tree represented as an array into a min heap, where every parent node is smaller than or equal to its children.
 */

#include <stdio.h>

void minHeapify(int a[], int n, int i)
{
    int smallest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;
    int temp;

    if(left < n && a[left] < a[smallest])
        smallest = left;

    if(right < n && a[right] < a[smallest])
        smallest = right;

    if(smallest != i)
    {
        temp = a[i];
        a[i] = a[smallest];
        a[smallest] = temp;

        minHeapify(a, n, smallest);
    }
}

int main()
{
    int a[100], n, i;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter elements: ");
    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    for(i = n / 2 - 1; i >= 0; i--)
        minHeapify(a, n, i);

    printf("Min Heap: ");
    for(i = 0; i < n; i++)
        printf("%d ", a[i]);

    return 0;
}
