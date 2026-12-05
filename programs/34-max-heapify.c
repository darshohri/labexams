/*
 * 34. Max Heapify
 * Description: Convert an array into a Max Heap and display the resulting heap.
 */

#include <stdio.h>

void heapify(int a[], int n, int i)
{
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;
    int temp;

    if(left < n && a[left] > a[largest])
        largest = left;

    if(right < n && a[right] > a[largest])
        largest = right;

    if(largest != i)
    {
        temp = a[i];
        a[i] = a[largest];
        a[largest] = temp;

        heapify(a, n, largest);
    }
}

int main()
{
    int a[100], n, i;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter elements:\n");

    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    for(i = n / 2 - 1; i >= 0; i--)
        heapify(a, n, i);

    printf("Max Heap:\n");

    for(i = 0; i < n; i++)
        printf("%d ", a[i]);

    return 0;
}
