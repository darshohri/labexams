/*
 * 36. Undo Redo
 * Description: Implements undo and redo operations using two stacks to restore previous values.
 */

#include <stdio.h>

#define SIZE 100

int undoStack[SIZE], redoStack[SIZE];
int uTop = -1, rTop = -1;
int current = 0;

void undo()
{
    if(uTop == -1)
    {
        printf("Nothing to undo\n");
        return;
    }

    redoStack[++rTop] = current;
    current = undoStack[uTop--];

    printf("Current value = %d\n", current);
}

void redo()
{
    if(rTop == -1)
    {
        printf("Nothing to redo\n");
        return;
    }

    undoStack[++uTop] = current;
    current = redoStack[rTop--];

    printf("Current value = %d\n", current);
}

void perform(int x)
{
    if(uTop < SIZE - 1)
        undoStack[++uTop] = current;

    current = x;
    rTop = -1;

    printf("Current value = %d\n", current);
}

int main()
{
    int ch, x;

    do
    {
        printf("\n1.Perform 2.Undo 3.Redo 4.Display 5.Exit\n");
        scanf("%d", &ch);

        switch(ch)
        {
            case 1:
                printf("Enter value: ");
                scanf("%d", &x);
                perform(x);
                break;

            case 2: undo(); break;
            case 3: redo(); break;
            case 4: printf("Current = %d\n", current); break;
            case 5: break;
            default: printf("Invalid choice\n");
        }

    } while(ch != 5);

    return 0;
}
