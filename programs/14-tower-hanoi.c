/*
 * 14. Tower Hanoi
 * Description: Transfer disks from Source to Destination using Temporary and count the total movements.
 */

#include <stdio.h>

int count = 0;

void hanoi(int n, char source, char temp, char dest)
{
    if(n == 1)
    {
        printf("Move disk 1 from %c to %c\n", source, dest);
        count++;
        return;
    }

    hanoi(n - 1, source, dest, temp);

    printf("Move disk %d from %c to %c\n", n, source, dest);
    count++;

    hanoi(n - 1, temp, source, dest);
}

int main()
{
    int n;

    printf("Enter number of disks: ");
    scanf("%d", &n);

    if(n < 1 || n > 15)
    {
        printf("Invalid input");
        return 0;
    }

    hanoi(n, 'A', 'B', 'C');

    printf("Total movements = %d", count);

    return 0;
}
