// Preloaded files displayed in the Notepad++ workspace.

window.WDD_FILES = [
  {
    id: "array-insertion",
    name: "1. Array Insertion",
    language: "C source file",
    code: `/*
 * 1. Array Insertion
 * Description: Insert an element at a user-specified position in an array.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i, pos, value;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter array elements:\\n");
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

        printf("Updated array:\\n");

        for(i = 0; i < n; i++)
            printf("%d ", a[i]);
    }

    return 0;
}`
  },
  {
    id: "array-deletion",
    name: "2. Array Deletion",
    language: "C source file",
    code: `/*
 * 2. Array Deletion
 * Description: Delete an element from a specified position in an array.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i, pos;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter array elements:\\n");
    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    printf("Enter position to delete: ");
    scanf("%d", &pos);

    if(pos < 1 || pos > n)
    {
        printf("Invalid position");
    }
    else
    {
        for(i = pos - 1; i < n - 1; i++)
            a[i] = a[i + 1];

        n--;

        printf("Updated array:\\n");

        for(i = 0; i < n; i++)
            printf("%d ", a[i]);
    }

    return 0;
}`
  },
  {
    id: "array-statistics",
    name: "3. Array Statistics",
    language: "C source file",
    code: `/*
 * 3. Array Statistics
 * Description: Find the largest, smallest, second-largest element, sum and average of array elements.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i;
    int max, min, second;
    int sum = 0, found = 0;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    if(n < 1 || n > 100)
    {
        printf("Invalid size");
        return 0;
    }

    printf("Enter elements:\\n");

    for(i = 0; i < n; i++)
    {
        scanf("%d", &a[i]);
        sum += a[i];
    }

    max = min = a[0];

    for(i = 1; i < n; i++)
    {
        if(a[i] > max)
            max = a[i];

        if(a[i] < min)
            min = a[i];
    }

    for(i = 0; i < n; i++)
    {
        if(a[i] < max)
        {
            if(!found || a[i] > second)
            {
                second = a[i];
                found = 1;
            }
        }
    }

    printf("Largest = %d\\n", max);
    printf("Smallest = %d\\n", min);
    printf("Sum = %d\\n", sum);
    printf("Average = %.2f\\n", (float)sum / n);

    if(found)
        printf("Second Largest = %d", second);
    else
        printf("No second largest distinct element");

    return 0;
}`
  },
  {
    id: "array-reverse",
    name: "4. Array Reverse",
    language: "C source file",
    code: `/*
 * 4. Array Reverse
 * Description: Reverse an array and display the elements in reverse order.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i, temp;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter elements:\\n");

    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    for(i = 0; i < n / 2; i++)
    {
        temp = a[i];
        a[i] = a[n - 1 - i];
        a[n - 1 - i] = temp;
    }

    printf("Reversed array:\\n");

    for(i = 0; i < n; i++)
        printf("%d ", a[i]);

    return 0;
}`
  },
  {
    id: "linear-search",
    name: "5. Linear Search",
    language: "C source file",
    code: `/*
 * 5. Linear Search
 * Description: Search for an element in an array and count the number of comparisons.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i, key;
    int count = 0, found = 0;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter elements:\\n");

    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    printf("Enter element to search: ");
    scanf("%d", &key);

    for(i = 0; i < n; i++)
    {
        count++;

        if(a[i] == key)
        {
            printf("Element found at position %d\\n", i + 1);
            found = 1;
            break;
        }
    }

    if(!found)
        printf("Element not found\\n");

    printf("Comparisons = %d", count);

    return 0;
}`
  },
  {
    id: "binary-search",
    name: "6. Binary Search",
    language: "C source file",
    code: `/*
 * 6. Binary Search
 * Description: Search for an element in a sorted array using Binary Search and count comparisons.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i, key;
    int low, high, mid;
    int count = 0, found = 0;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter sorted elements:\\n");

    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    printf("Enter element to search: ");
    scanf("%d", &key);

    low = 0;
    high = n - 1;

    while(low <= high)
    {
        mid = (low + high) / 2;
        count++;

        if(a[mid] == key)
        {
            printf("Found at position %d\\n", mid + 1);
            found = 1;
            break;
        }
        else if(key < a[mid])
            high = mid - 1;
        else
            low = mid + 1;
    }

    if(!found)
        printf("Element not found\\n");

    printf("Comparisons = %d", count);

    return 0;
}`
  },
  {
    id: "bubble-sort",
    name: "7. Bubble Sort",
    language: "C source file",
    code: `/*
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

    printf("Enter elements:\\n");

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

    printf("Sorted array:\\n");

    for(i = 0; i < n; i++)
        printf("%d ", a[i]);

    printf("\\nComparisons = %d", comp);
    printf("\\nSwaps = %d", swaps);

    return 0;
}`
  },
  {
    id: "selection-sort",
    name: "8. Selection Sort",
    language: "C source file",
    code: `/*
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

    printf("Enter elements:\\n");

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

    printf("Sorted array:\\n");

    for(i = 0; i < n; i++)
        printf("%d ", a[i]);

    printf("\\nComparisons = %d", comp);
    printf("\\nSwaps = %d", swaps);

    return 0;
}`
  },
  {
    id: "insertion-sort",
    name: "9. Insertion Sort",
    language: "C source file",
    code: `/*
 * 9. Insertion Sort
 * Description: Sort an array by inserting each element into its correct position in the already sorted portion.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i, j, key;
    int comp = 0, shifts = 0;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter elements:\\n");

    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    for(i = 1; i < n; i++)
    {
        key = a[i];
        j = i - 1;

        while(j >= 0)
        {
            comp++;

            if(a[j] > key)
            {
                a[j + 1] = a[j];
                shifts++;
                j--;
            }
            else
                break;
        }

        a[j + 1] = key;
    }

    printf("Sorted array:\\n");

    for(i = 0; i < n; i++)
        printf("%d ", a[i]);

    printf("\\nComparisons = %d", comp);
    printf("\\nShifts = %d", shifts);

    return 0;
}`
  },
  {
    id: "quick-sort",
    name: "10. Quick Sort",
    language: "C source file",
    code: `/*
 * 10. Quick Sort
 * Description: Sort an array using the Quick Sort algorithm by selecting a pivot and partitioning the array.
 */

#include <stdio.h>

int partition(int a[], int low, int high)
{
    int pivot = a[high];
    int i = low - 1, j, temp;

    for(j = low; j < high; j++)
    {
        if(a[j] < pivot)
        {
            i++;

            temp = a[i];
            a[i] = a[j];
            a[j] = temp;
        }
    }

    temp = a[i + 1];
    a[i + 1] = a[high];
    a[high] = temp;

    return i + 1;
}

void quickSort(int a[], int low, int high)
{
    int p;

    if(low < high)
    {
        p = partition(a, low, high);

        quickSort(a, low, p - 1);
        quickSort(a, p + 1, high);
    }
}

int main()
{
    int a[100], n, i;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter elements:\\n");

    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    quickSort(a, 0, n - 1);

    printf("Sorted array:\\n");

    for(i = 0; i < n; i++)
        printf("%d ", a[i]);

    return 0;
}`
  },
  {
    id: "merge-sort",
    name: "11. Merge Sort",
    language: "C source file",
    code: `/*
 * 11. Merge Sort
 * Description: Sort an array by recursively dividing it into smaller arrays and merging them in sorted order.
 */

#include <stdio.h>

int temp[100];

void merge(int a[], int low, int mid, int high)
{
    int i = low, j = mid + 1, k = low;

    while(i <= mid && j <= high)
    {
        if(a[i] <= a[j])
            temp[k++] = a[i++];
        else
            temp[k++] = a[j++];
    }

    while(i <= mid)
        temp[k++] = a[i++];

    while(j <= high)
        temp[k++] = a[j++];

    for(i = low; i <= high; i++)
        a[i] = temp[i];
}

void mergeSort(int a[], int low, int high)
{
    int mid;

    if(low < high)
    {
        mid = (low + high) / 2;

        mergeSort(a, low, mid);
        mergeSort(a, mid + 1, high);

        merge(a, low, mid, high);
    }
}

int main()
{
    int a[100], n, i;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter elements:\\n");

    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    mergeSort(a, 0, n - 1);

    printf("Sorted array:\\n");

    for(i = 0; i < n; i++)
        printf("%d ", a[i]);

    return 0;
}`
  },
  {
    id: "factorial",
    name: "12. Factorial",
    language: "C source file",
    code: `/*
 * 12. Factorial
 * Description: Calculate the factorial of a number using a recursive function.
 */

#include <stdio.h>

int factorial(int n)
{
    if(n == 0 || n == 1)
        return 1;

    return n * factorial(n - 1);
}

int main()
{
    int n;

    printf("Enter a number: ");
    scanf("%d", &n);

    if(n < 0 || n > 12)
        printf("Invalid input");
    else
        printf("Factorial = %d", factorial(n));

    return 0;
}`
  },
  {
    id: "fibonacci",
    name: "13. Fibonacci",
    language: "C source file",
    code: `/*
 * 13. Fibonacci
 * Description: Generate the Fibonacci series using recursion.
 */

#include <stdio.h>

int fib(int n)
{
    if(n == 0)
        return 0;

    if(n == 1)
        return 1;

    return fib(n - 1) + fib(n - 2);
}

int main()
{
    int n, i;

    printf("Enter number of terms: ");
    scanf("%d", &n);

    if(n < 0 || n > 40)
    {
        printf("Invalid input");
        return 0;
    }

    for(i = 0; i < n; i++)
        printf("%d ", fib(i));

    return 0;
}`
  },
  {
    id: "tower-hanoi",
    name: "14. Tower Hanoi",
    language: "C source file",
    code: `/*
 * 14. Tower Hanoi
 * Description: Transfer disks from Source to Destination using Temporary and count the total movements.
 */

#include <stdio.h>

int count = 0;

void hanoi(int n, char source, char temp, char dest)
{
    if(n == 1)
    {
        printf("Move disk 1 from %c to %c\\n", source, dest);
        count++;
        return;
    }

    hanoi(n - 1, source, dest, temp);

    printf("Move disk %d from %c to %c\\n", n, source, dest);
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
}`
  },
  {
    id: "digit-recursion",
    name: "15. Digit Recursion",
    language: "C source file",
    code: `/*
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

    printf("Sum of digits = %d\\n", sum(n));
    printf("Reverse = %d\\n", reverse(n, 0));
    printf("Number of digits = %d", digits(n));

    return 0;
}`
  },
  {
    id: "stack-operations",
    name: "16. Stack Operations",
    language: "C source file",
    code: `/*
 * 16. Stack Operations
 * Description: Implement a stack using an array with Push, Pop, Peek and Display operations.
 */

#include <stdio.h>

#define SIZE 100

int stack[SIZE];
int top = -1;

void push(int x)
{
    if(top == SIZE - 1)
        printf("Stack Overflow\\n");
    else
    {
        stack[++top] = x;
        printf("Inserted\\n");
    }
}

void pop()
{
    if(top == -1)
        printf("Stack Underflow\\n");
    else
        printf("Deleted = %d\\n", stack[top--]);
}

void peek()
{
    if(top == -1)
        printf("Stack Empty\\n");
    else
        printf("Top = %d\\n", stack[top]);
}

void display()
{
    int i;

    if(top == -1)
        printf("Stack Empty\\n");
    else
    {
        for(i = top; i >= 0; i--)
            printf("%d ", stack[i]);

        printf("\\n");
    }
}

int main()
{
    int ch, x;

    do
    {
        printf("\\n1.Push 2.Pop 3.Peek 4.Display 5.Exit\\n");
        scanf("%d", &ch);

        switch(ch)
        {
            case 1:
                printf("Enter value: ");
                scanf("%d", &x);
                push(x);
                break;

            case 2:
                pop();
                break;

            case 3:
                peek();
                break;

            case 4:
                display();
                break;

            case 5:
                break;

            default:
                printf("Invalid choice\\n");
        }

    } while(ch != 5);

    return 0;
}`
  },
  {
    id: "balanced-parentheses",
    name: "17. Balanced Parentheses",
    language: "C source file",
    code: `/*
 * 17. Balanced Parentheses
 * Description: Check whether opening and closing brackets match correctly using a stack.
 */

#include <stdio.h>
#include <string.h>

int main()
{
    char exp[100], stack[100];
    int top = -1, i, valid = 1;

    printf("Enter expression: ");
    scanf("%99s", exp);

    for(i = 0; exp[i] != '\\0'; i++)
    {
        if(exp[i] == '(' || exp[i] == '{' || exp[i] == '[')
        {
            stack[++top] = exp[i];
        }
        else if(exp[i] == ')' || exp[i] == '}' || exp[i] == ']')
        {
            if(top == -1)
            {
                valid = 0;
                break;
            }

            if((exp[i] == ')' && stack[top] == '(') ||
               (exp[i] == '}' && stack[top] == '{') ||
               (exp[i] == ']' && stack[top] == '['))
            {
                top--;
            }
            else
            {
                valid = 0;
                break;
            }
        }
    }

    if(top != -1)
        valid = 0;

    if(valid)
        printf("Balanced Expression");
    else
        printf("Unbalanced Expression");

    return 0;
}`
  },
  {
    id: "infix-to-postfix",
    name: "18. Infix to Postfix",
    language: "C source file",
    code: `/*
 * 18. Infix to Postfix
 * Description: Converts an infix expression into postfix notation using an operator stack.
 */

#include <stdio.h>
#include <ctype.h>

char stack[100];
int top = -1;

int precedence(char c)
{
    if(c == '^') return 3;
    if(c == '*' || c == '/') return 2;
    if(c == '+' || c == '-') return 1;
    return 0;
}

int main()
{
    char infix[100], postfix[100];
    int i, k = 0;

    printf("Enter infix expression: ");
    scanf("%99s", infix);

    for(i = 0; infix[i] != '\\0'; i++)
    {
        char c = infix[i];

        if(isalnum((unsigned char)c))
            postfix[k++] = c;

        else if(c == '(')
            stack[++top] = c;

        else if(c == ')')
        {
            while(top != -1 && stack[top] != '(')
                postfix[k++] = stack[top--];

            if(top == -1)
            {
                printf("Invalid expression");
                return 0;
            }

            top--;
        }

        else if(c == '+' || c == '-' || c == '*' ||
                c == '/' || c == '^')
        {
            while(top != -1 && stack[top] != '(' &&
                 (precedence(stack[top]) > precedence(c) ||
                 (precedence(stack[top]) == precedence(c) && c != '^')))
                postfix[k++] = stack[top--];

            stack[++top] = c;
        }
        else
        {
            printf("Invalid expression");
            return 0;
        }
    }

    while(top != -1)
    {
        if(stack[top] == '(')
        {
            printf("Invalid expression");
            return 0;
        }

        postfix[k++] = stack[top--];
    }

    postfix[k] = '\\0';

    printf("Postfix = %s", postfix);

    return 0;
}`
  },
  {
    id: "linear-queue",
    name: "19. Linear Queue",
    language: "C source file",
    code: `/*
 * 19. Linear Queue
 * Description: Implement a linear queue using an array with Enqueue, Dequeue and Display operations.
 */

#include <stdio.h>

#define SIZE 100

int queue[SIZE];
int front = 0, rear = -1;

void enqueue(int x)
{
    if(rear == SIZE - 1)
        printf("Queue Full\\n");
    else
    {
        queue[++rear] = x;
        printf("Inserted\\n");
    }
}

void dequeue()
{
    if(front > rear)
        printf("Queue Empty\\n");
    else
    {
        printf("Deleted = %d\\n", queue[front]);
        front++;
    }

    if(front > rear)
    {
        front = 0;
        rear = -1;
    }
}

void display()
{
    int i;

    if(front > rear)
        printf("Queue Empty\\n");
    else
    {
        for(i = front; i <= rear; i++)
            printf("%d ", queue[i]);

        printf("\\n");
    }
}

int main()
{
    int ch, x;

    do
    {
        printf("\\n1.Enqueue 2.Dequeue 3.Display 4.Exit\\n");
        scanf("%d", &ch);

        switch(ch)
        {
            case 1:
                printf("Enter value: ");
                scanf("%d", &x);
                enqueue(x);
                break;

            case 2:
                dequeue();
                break;

            case 3:
                display();
                break;

            case 4:
                break;

            default:
                printf("Invalid choice\\n");
        }

    } while(ch != 4);

    return 0;
}`
  },
  {
    id: "circular-queue",
    name: "20. Circular Queue",
    language: "C source file",
    code: `/*
 * 20. Circular Queue
 * Description: Implement a circular queue using an array to reuse empty positions.
 */

#include <stdio.h>

#define SIZE 5

int queue[SIZE];
int front = -1, rear = -1;

void enqueue(int x)
{
    if((rear + 1) % SIZE == front)
    {
        printf("Queue Full\\n");
        return;
    }

    if(front == -1)
        front = 0;

    rear = (rear + 1) % SIZE;
    queue[rear] = x;

    printf("Inserted\\n");
}

void dequeue()
{
    if(front == -1)
    {
        printf("Queue Empty\\n");
        return;
    }

    printf("Deleted = %d\\n", queue[front]);

    if(front == rear)
        front = rear = -1;
    else
        front = (front + 1) % SIZE;
}

void display()
{
    int i;

    if(front == -1)
    {
        printf("Queue Empty\\n");
        return;
    }

    i = front;

    while(1)
    {
        printf("%d ", queue[i]);

        if(i == rear)
            break;

        i = (i + 1) % SIZE;
    }

    printf("\\n");
}

int main()
{
    int ch, x;

    do
    {
        printf("\\n1.Enqueue 2.Dequeue 3.Display 4.Exit\\n");
        scanf("%d", &ch);

        switch(ch)
        {
            case 1:
                printf("Enter value: ");
                scanf("%d", &x);
                enqueue(x);
                break;

            case 2:
                dequeue();
                break;

            case 3:
                display();
                break;

            case 4:
                break;

            default:
                printf("Invalid choice\\n");
        }

    } while(ch != 4);

    return 0;
}`
  },
  {
    id: "singly-linked-list",
    name: "21. Singly Linked List",
    language: "C source file",
    code: `/*
 * 21. Singly Linked List
 * Description: Implement a singly linked list with insertion, deletion, searching and display operations.
 */

#include <stdio.h>
#include <stdlib.h>

struct Node
{
    int data;
    struct Node *next;
};

struct Node *head = NULL;

void insert(int x)
{
    struct Node *newNode, *temp;

    newNode = malloc(sizeof(struct Node));

    if(newNode == NULL)
        return;

    newNode->data = x;
    newNode->next = NULL;

    if(head == NULL)
        head = newNode;
    else
    {
        temp = head;

        while(temp->next != NULL)
            temp = temp->next;

        temp->next = newNode;
    }
}

void delete(int x)
{
    struct Node *temp = head, *prev = NULL;

    while(temp != NULL && temp->data != x)
    {
        prev = temp;
        temp = temp->next;
    }

    if(temp == NULL)
    {
        printf("Not found\\n");
        return;
    }

    if(prev == NULL)
        head = temp->next;
    else
        prev->next = temp->next;

    free(temp);

    printf("Deleted\\n");
}

void search(int x)
{
    struct Node *temp = head;
    int pos = 1;

    while(temp != NULL)
    {
        if(temp->data == x)
        {
            printf("Found at position %d\\n", pos);
            return;
        }

        temp = temp->next;
        pos++;
    }

    printf("Not found\\n");
}

void display()
{
    struct Node *temp = head;

    while(temp != NULL)
    {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }

    printf("NULL\\n");
}

int main()
{
    int ch, x;

    do
    {
        printf("\\n1.Insert 2.Delete 3.Search 4.Display 5.Exit\\n");
        scanf("%d", &ch);

        switch(ch)
        {
            case 1:
                scanf("%d", &x);
                insert(x);
                break;

            case 2:
                scanf("%d", &x);
                delete(x);
                break;

            case 3:
                scanf("%d", &x);
                search(x);
                break;

            case 4:
                display();
                break;

            case 5:
                break;

            default:
                printf("Invalid choice\\n");
        }

    } while(ch != 5);

    return 0;
}`
  },
  {
    id: "doubly-linked-list",
    name: "22. Doubly Linked List",
    language: "C source file",
    code: `/*
 * 22. Doubly Linked List
 * Description: Implement a doubly linked list with insertion, deletion and forward/backward traversal.
 */

#include <stdio.h>
#include <stdlib.h>

struct Node
{
    int data;
    struct Node *prev;
    struct Node *next;
};

struct Node *head = NULL;

void insert(int x)
{
    struct Node *newNode, *temp;

    newNode = malloc(sizeof(struct Node));

    if(newNode == NULL)
        return;

    newNode->data = x;
    newNode->next = NULL;
    newNode->prev = NULL;

    if(head == NULL)
        head = newNode;
    else
    {
        temp = head;

        while(temp->next != NULL)
            temp = temp->next;

        temp->next = newNode;
        newNode->prev = temp;
    }
}

void delete(int x)
{
    struct Node *temp = head;

    while(temp != NULL && temp->data != x)
        temp = temp->next;

    if(temp == NULL)
    {
        printf("Not found\\n");
        return;
    }

    if(temp->prev != NULL)
        temp->prev->next = temp->next;
    else
        head = temp->next;

    if(temp->next != NULL)
        temp->next->prev = temp->prev;

    free(temp);

    printf("Deleted\\n");
}

void forward()
{
    struct Node *temp = head;

    while(temp != NULL)
    {
        printf("%d ", temp->data);
        temp = temp->next;
    }

    printf("\\n");
}

void backward()
{
    struct Node *temp = head;

    if(temp == NULL)
        return;

    while(temp->next != NULL)
        temp = temp->next;

    while(temp != NULL)
    {
        printf("%d ", temp->data);
        temp = temp->prev;
    }

    printf("\\n");
}

int main()
{
    int ch, x;

    do
    {
        printf("\\n1.Insert 2.Delete 3.Forward 4.Backward 5.Exit\\n");
        scanf("%d", &ch);

        switch(ch)
        {
            case 1:
                scanf("%d", &x);
                insert(x);
                break;

            case 2:
                scanf("%d", &x);
                delete(x);
                break;

            case 3:
                forward();
                break;

            case 4:
                backward();
                break;

            case 5:
                break;

            default:
                printf("Invalid choice\\n");
        }

    } while(ch != 5);

    return 0;
}`
  },
  {
    id: "circular-linked-list",
    name: "23. Circular Linked List",
    language: "C source file",
    code: `/*
 * 23. Circular Linked List
 * Description: Implement a circular linked list with insertion, deletion and display operations.
 */

#include <stdio.h>
#include <stdlib.h>

struct Node
{
    int data;
    struct Node *next;
};

struct Node *last = NULL;

void insert(int x)
{
    struct Node *newNode;

    newNode = malloc(sizeof(struct Node));

    if(newNode == NULL)
        return;

    newNode->data = x;

    if(last == NULL)
    {
        last = newNode;
        newNode->next = newNode;
    }
    else
    {
        newNode->next = last->next;
        last->next = newNode;
        last = newNode;
    }
}

void delete(int x)
{
    struct Node *temp, *prev;

    if(last == NULL)
    {
        printf("List Empty\\n");
        return;
    }

    temp = last->next;
    prev = last;

    do
    {
        if(temp->data == x)
        {
            if(temp == last && temp->next == last)
                last = NULL;
            else
            {
                prev->next = temp->next;

                if(temp == last)
                    last = prev;
            }

            free(temp);
            printf("Deleted\\n");
            return;
        }

        prev = temp;
        temp = temp->next;

    } while(temp != last->next);

    printf("Not found\\n");
}

void display()
{
    struct Node *temp;

    if(last == NULL)
    {
        printf("List Empty\\n");
        return;
    }

    temp = last->next;

    do
    {
        printf("%d ", temp->data);
        temp = temp->next;
    } while(temp != last->next);

    printf("\\n");
}

int main()
{
    int ch, x;

    do
    {
        printf("\\n1.Insert 2.Delete 3.Display 4.Exit\\n");
        scanf("%d", &ch);

        switch(ch)
        {
            case 1:
                scanf("%d", &x);
                insert(x);
                break;

            case 2:
                scanf("%d", &x);
                delete(x);
                break;

            case 3:
                display();
                break;

            case 4:
                break;

            default:
                printf("Invalid choice\\n");
        }

    } while(ch != 4);

    return 0;
}`
  },
  {
    id: "reverse-linked-list",
    name: "24. Reverse Linked List",
    language: "C source file",
    code: `/*
 * 24. Reverse Linked List
 * Description: Reverse the links of a singly linked list and display the reversed list.
 */

#include <stdio.h>
#include <stdlib.h>

struct Node
{
    int data;
    struct Node *next;
};

struct Node *head = NULL;

void insert(int x)
{
    struct Node *newNode, *temp;

    newNode = malloc(sizeof(struct Node));

    if(newNode == NULL)
        return;

    newNode->data = x;
    newNode->next = NULL;

    if(head == NULL)
        head = newNode;
    else
    {
        temp = head;

        while(temp->next != NULL)
            temp = temp->next;

        temp->next = newNode;
    }
}

void reverse()
{
    struct Node *prev = NULL;
    struct Node *current = head;
    struct Node *next;

    while(current != NULL)
    {
        next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    }

    head = prev;
}

void display()
{
    struct Node *temp = head;

    while(temp != NULL)
    {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }

    printf("NULL\\n");
}

int main()
{
    int n, i, x;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    for(i = 0; i < n; i++)
    {
        scanf("%d", &x);
        insert(x);
    }

    printf("Original list:\\n");
    display();

    reverse();

    printf("Reversed list:\\n");
    display();

    return 0;
}`
  },
  {
    id: "bst-traversals",
    name: "25. BST Traversals",
    language: "C source file",
    code: `/*
 * 25. BST Traversals
 * Description: Create a Binary Search Tree by inserting elements and display Inorder, Preorder and Postorder traversals.
 */

#include <stdio.h>
#include <stdlib.h>

struct Node
{
    int data;
    struct Node *left, *right;
};

struct Node* insert(struct Node *root, int x)
{
    if(root == NULL)
    {
        struct Node *newNode = malloc(sizeof(struct Node));

        if(newNode == NULL)
            return NULL;

        newNode->data = x;
        newNode->left = NULL;
        newNode->right = NULL;

        return newNode;
    }

    if(x < root->data)
        root->left = insert(root->left, x);
    else if(x > root->data)
        root->right = insert(root->right, x);

    return root;
}

void inorder(struct Node *root)
{
    if(root != NULL)
    {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}

void preorder(struct Node *root)
{
    if(root != NULL)
    {
        printf("%d ", root->data);
        preorder(root->left);
        preorder(root->right);
    }
}

void postorder(struct Node *root)
{
    if(root != NULL)
    {
        postorder(root->left);
        postorder(root->right);
        printf("%d ", root->data);
    }
}

int main()
{
    struct Node *root = NULL;
    int n, i, x;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    for(i = 0; i < n; i++)
    {
        scanf("%d", &x);
        root = insert(root, x);
    }

    printf("Inorder: ");
    inorder(root);

    printf("\\nPreorder: ");
    preorder(root);

    printf("\\nPostorder: ");
    postorder(root);

    return 0;
}`
  },
  {
    id: "bst-search",
    name: "26. BST Search",
    language: "C source file",
    code: `/*
 * 26. BST Search
 * Description: Search for an element in a BST and find its minimum and maximum values.
 */

#include <stdio.h>
#include <stdlib.h>

struct Node
{
    int data;
    struct Node *left, *right;
};

struct Node* insert(struct Node *root, int x)
{
    if(root == NULL)
    {
        struct Node *newNode = malloc(sizeof(struct Node));

        if(newNode == NULL)
            return NULL;

        newNode->data = x;
        newNode->left = NULL;
        newNode->right = NULL;

        return newNode;
    }

    if(x < root->data)
        root->left = insert(root->left, x);
    else if(x > root->data)
        root->right = insert(root->right, x);

    return root;
}

void search(struct Node *root, int key)
{
    if(root == NULL)
    {
        printf("Not Found\\n");
        return;
    }

    if(root->data == key)
        printf("Found\\n");
    else if(key < root->data)
        search(root->left, key);
    else
        search(root->right, key);
}

void minimum(struct Node *root)
{
    if(root == NULL)
        return;

    while(root->left != NULL)
        root = root->left;

    printf("Minimum = %d\\n", root->data);
}

void maximum(struct Node *root)
{
    if(root == NULL)
        return;

    while(root->right != NULL)
        root = root->right;

    printf("Maximum = %d\\n", root->data);
}

int main()
{
    struct Node *root = NULL;
    int n, i, x, key;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    for(i = 0; i < n; i++)
    {
        scanf("%d", &x);
        root = insert(root, x);
    }

    printf("Enter element to search: ");
    scanf("%d", &key);

    search(root, key);

    if(root != NULL)
    {
        minimum(root);
        maximum(root);
    }

    return 0;
}`
  },
  {
    id: "bst-deletion",
    name: "27. BST Deletion",
    language: "C source file",
    code: `/*
 * 27. BST Deletion
 * Description: Delete a node from a BST while handling leaf nodes, nodes with one child and nodes with two children.
 */

#include <stdio.h>
#include <stdlib.h>

struct Node
{
    int data;
    struct Node *left, *right;
};

struct Node* insert(struct Node *root, int x)
{
    if(root == NULL)
    {
        struct Node *newNode = malloc(sizeof(struct Node));

        if(newNode == NULL)
            return NULL;

        newNode->data = x;
        newNode->left = NULL;
        newNode->right = NULL;

        return newNode;
    }

    if(x < root->data)
        root->left = insert(root->left, x);
    else if(x > root->data)
        root->right = insert(root->right, x);

    return root;
}

struct Node* findMin(struct Node *root)
{
    while(root->left != NULL)
        root = root->left;

    return root;
}

struct Node* deleteNode(struct Node *root, int key)
{
    struct Node *temp;

    if(root == NULL)
        return NULL;

    if(key < root->data)
        root->left = deleteNode(root->left, key);

    else if(key > root->data)
        root->right = deleteNode(root->right, key);

    else
    {
        if(root->left == NULL)
        {
            temp = root->right;
            free(root);
            return temp;
        }
        else if(root->right == NULL)
        {
            temp = root->left;
            free(root);
            return temp;
        }

        temp = findMin(root->right);

        root->data = temp->data;

        root->right = deleteNode(root->right, temp->data);
    }

    return root;
}

void inorder(struct Node *root)
{
    if(root != NULL)
    {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}

int main()
{
    struct Node *root = NULL;
    int n, i, x, key;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    for(i = 0; i < n; i++)
    {
        scanf("%d", &x);
        root = insert(root, x);
    }

    printf("Enter value to delete: ");
    scanf("%d", &key);

    root = deleteNode(root, key);

    printf("Updated BST (Inorder): ");
    inorder(root);

    return 0;
}`
  },
  {
    id: "graph-matrix",
    name: "28. Graph Matrix",
    language: "C source file",
    code: `/*
 * 28. Graph Matrix
 * Description: Represent a graph using an adjacency matrix and display its connections.
 */

#include <stdio.h>

int main()
{
    int a[20][20];
    int n, i, j;

    printf("Enter number of vertices: ");
    scanf("%d", &n);

    if(n < 1 || n > 20)
    {
        printf("Invalid number of vertices");
        return 0;
    }

    printf("Enter adjacency matrix:\\n");

    for(i = 0; i < n; i++)
    {
        for(j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    }

    printf("Adjacency Matrix:\\n");

    for(i = 0; i < n; i++)
    {
        for(j = 0; j < n; j++)
            printf("%d ", a[i][j]);

        printf("\\n");
    }

    return 0;
}`
  },
  {
    id: "bfs-traversal",
    name: "29. BFS Traversal",
    language: "C source file",
    code: `/*
 * 29. BFS Traversal
 * Description: Perform Breadth First Search on a graph using an adjacency matrix and a queue.
 */

#include <stdio.h>

int main()
{
    int a[20][20], visited[20] = {0};
    int queue[20];
    int n, start;
    int front = 0, rear = -1;
    int i, current;

    printf("Enter number of vertices: ");
    scanf("%d", &n);

    if(n < 1 || n > 20)
    {
        printf("Invalid number of vertices");
        return 0;
    }

    printf("Enter adjacency matrix:\\n");

    for(i = 0; i < n; i++)
    {
        for(int j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    }

    printf("Enter starting vertex (0 to %d): ", n - 1);
    scanf("%d", &start);

    if(start < 0 || start >= n)
    {
        printf("Invalid vertex");
        return 0;
    }

    visited[start] = 1;
    queue[++rear] = start;

    printf("BFS Traversal: ");

    while(front <= rear)
    {
        current = queue[front++];

        printf("%d ", current);

        for(i = 0; i < n; i++)
        {
            if(a[current][i] == 1 && visited[i] == 0)
            {
                visited[i] = 1;
                queue[++rear] = i;
            }
        }
    }

    return 0;
}`
  },
  {
    id: "dfs-traversal",
    name: "30. DFS Traversal",
    language: "C source file",
    code: `/*
 * 30. DFS Traversal
 * Description: Perform Depth First Search on a graph using an adjacency matrix and recursion.
 */

#include <stdio.h>

int a[20][20];
int visited[20] = {0};
int n;

void DFS(int v)
{
    int i;

    visited[v] = 1;

    printf("%d ", v);

    for(i = 0; i < n; i++)
    {
        if(a[v][i] == 1 && visited[i] == 0)
        {
            DFS(i);
        }
    }
}

int main()
{
    int i, j, start;

    printf("Enter number of vertices: ");
    scanf("%d", &n);

    if(n < 1 || n > 20)
    {
        printf("Invalid number of vertices");
        return 0;
    }

    printf("Enter adjacency matrix:\\n");

    for(i = 0; i < n; i++)
    {
        for(j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    }

    printf("Enter starting vertex (0 to %d): ", n - 1);
    scanf("%d", &start);

    if(start < 0 || start >= n)
    {
        printf("Invalid vertex");
        return 0;
    }

    printf("DFS Traversal: ");

    DFS(start);

    return 0;
}`
  },
  {
    id: "dijkstra",
    name: "31. Dijkstra's Algorithm",
    language: "C source file",
    code: `/*
 * 31. Dijkstra's Algorithm
 * Description: Find the shortest distance from a source vertex to every other vertex in a weighted graph.
 * Remember:
 * - dist[] stores shortest distances.
 * - visited[] tracks processed vertices.
 * - Always select the unvisited vertex with minimum distance.
 * - Dijkstra does not work correctly with negative-weight edges.
 */

#include <stdio.h>

#define INF 9999

int main()
{
    int a[20][20], dist[20], visited[20] = {0};
    int n, source, i, j, count;
    int min, u;

    printf("Enter number of vertices: ");
    scanf("%d", &n);

    printf("Enter weighted adjacency matrix (0 for no edge):\\n");

    for(i = 0; i < n; i++)
    {
        for(j = 0; j < n; j++)
        {
            scanf("%d", &a[i][j]);

            if(i != j && a[i][j] == 0)
                a[i][j] = INF;
        }
    }

    printf("Enter source vertex: ");
    scanf("%d", &source);

    if(source < 0 || source >= n)
    {
        printf("Invalid source");
        return 0;
    }

    for(i = 0; i < n; i++)
        dist[i] = INF;

    dist[source] = 0;

    for(count = 0; count < n - 1; count++)
    {
        min = INF;
        u = -1;

        for(i = 0; i < n; i++)
        {
            if(!visited[i] && dist[i] < min)
            {
                min = dist[i];
                u = i;
            }
        }

        if(u == -1)
            break;

        visited[u] = 1;

        for(j = 0; j < n; j++)
        {
            if(!visited[j] && a[u][j] != INF &&
               dist[u] + a[u][j] < dist[j])
            {
                dist[j] = dist[u] + a[u][j];
            }
        }
    }

    printf("\\nShortest distances:\\n");

    for(i = 0; i < n; i++)
    {
        if(dist[i] == INF)
            printf("%d -> Unreachable\\n", i);
        else
            printf("%d -> %d\\n", i, dist[i]);
    }

    return 0;
}`
  },
  {
    id: "prims",
    name: "32. Prim's Algorithm",
    language: "C source file",
    code: `/*
 * 32. Prim's Algorithm
 * Description: Find the Minimum Spanning Tree (MST) of a connected, undirected, weighted graph.
 * Remember:
 * - Start from any vertex.
 * - Find the minimum edge connecting visited to unvisited vertices.
 * - Add the new vertex.
 * - Repeat until n-1 edges are selected.
 */

#include <stdio.h>

#define INF 9999

int main()
{
    int a[20][20], visited[20] = {0};
    int n, i, j, edges = 0;
    int min, u = -1, v = -1;
    int cost = 0;

    printf("Enter number of vertices: ");
    scanf("%d", &n);

    printf("Enter weighted adjacency matrix:\\n");

    for(i = 0; i < n; i++)
    {
        for(j = 0; j < n; j++)
        {
            scanf("%d", &a[i][j]);

            if(i != j && a[i][j] == 0)
                a[i][j] = INF;
        }
    }

    visited[0] = 1;

    printf("MST Edges:\\n");

    while(edges < n - 1)
    {
        min = INF;
        u = -1;
        v = -1;

        for(i = 0; i < n; i++)
        {
            if(visited[i])
            {
                for(j = 0; j < n; j++)
                {
                    if(!visited[j] && a[i][j] < min)
                    {
                        min = a[i][j];
                        u = i;
                        v = j;
                    }
                }
            }
        }

        if(u == -1)
        {
            printf("Graph is disconnected");
            return 0;
        }

        printf("%d - %d = %d\\n", u, v, min);

        cost += min;
        visited[v] = 1;
        edges++;
    }

    printf("Minimum Cost = %d", cost);

    return 0;
}`
  },
  {
    id: "kruskals",
    name: "33. Kruskal's Algorithm",
    language: "C source file",
    code: `/*
 * 33. Kruskal's Algorithm
 * Description: Find the Minimum Spanning Tree by selecting edges in increasing order of weight without creating cycles.
 * Remember:
 * - Sort all edges by weight.
 * - Select the smallest edge.
 * - Check whether it creates a cycle.
 * - If no cycle, include it.
 * - Stop after selecting n-1 edges.
 */

#include <stdio.h>

struct Edge
{
    int u, v, w;
};

int parent[20];

int find(int x)
{
    while(parent[x] != x)
        x = parent[x];

    return x;
}

void sort(struct Edge e[], int m)
{
    int i, j;
    struct Edge temp;

    for(i = 0; i < m - 1; i++)
    {
        for(j = 0; j < m - 1 - i; j++)
        {
            if(e[j].w > e[j + 1].w)
            {
                temp = e[j];
                e[j] = e[j + 1];
                e[j + 1] = temp;
            }
        }
    }
}

int main()
{
    struct Edge e[200];
    int n, m, i, count = 0;
    int cost = 0, u, v;

    printf("Enter vertices and edges: ");
    scanf("%d%d", &n, &m);

    printf("Enter edges (u v weight):\\n");

    for(i = 0; i < m; i++)
        scanf("%d%d%d", &e[i].u, &e[i].v, &e[i].w);

    for(i = 0; i < n; i++)
        parent[i] = i;

    sort(e, m);

    printf("MST Edges:\\n");

    for(i = 0; i < m && count < n - 1; i++)
    {
        u = find(e[i].u);
        v = find(e[i].v);

        if(u != v)
        {
            printf("%d - %d = %d\\n",
                   e[i].u, e[i].v, e[i].w);

            parent[u] = v;

            cost += e[i].w;
            count++;
        }
    }

    if(count != n - 1)
        printf("Graph is disconnected");
    else
        printf("Minimum Cost = %d", cost);

    return 0;
}`
  },
  {
    id: "heapify",
    name: "34. Max Heapify",
    language: "C source file",
    code: `/*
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

    printf("Enter elements:\\n");

    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    for(i = n / 2 - 1; i >= 0; i--)
        heapify(a, n, i);

    printf("Max Heap:\\n");

    for(i = 0; i < n; i++)
        printf("%d ", a[i]);

    return 0;
}`
  },
  {
    id: "min-heapify",
    name: "35. Min Heapify",
    language: "C source file",
    code: `/*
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
}`
  },
  {
    id: "postfix-evaluation",
    name: "36. Postfix Evaluation",
    language: "C source file",
    code: `/*
 * 36. Postfix Evaluation
 * Description: Evaluates a postfix expression using a stack and displays the final result.
 */

#include <stdio.h>
#include <ctype.h>

int stack[100], top = -1;

int main()
{
    char exp[100];
    int i, a, b, result;

    printf("Enter postfix expression: ");
    scanf("%99s", exp);

    for(i = 0; exp[i] != '\\0'; i++)
    {
        if(isdigit((unsigned char)exp[i]))
            stack[++top] = exp[i] - '0';
        else
        {
            if(top < 1)
            {
                printf("Invalid expression");
                return 0;
            }

            b = stack[top--];
            a = stack[top--];

            switch(exp[i])
            {
                case '+': result = a + b; break;
                case '-': result = a - b; break;
                case '*': result = a * b; break;

                case '/':
                    if(b == 0)
                    {
                        printf("Division by zero");
                        return 0;
                    }
                    result = a / b;
                    break;

                default:
                    printf("Invalid operator");
                    return 0;
            }

            stack[++top] = result;
        }
    }

    if(top == 0)
        printf("Result = %d", stack[top]);
    else
        printf("Invalid expression");

    return 0;
}`
  },
  {
    id: "undo-redo",
    name: "37. Undo Redo",
    language: "C source file",
    code: `/*
 * 37. Undo Redo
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
        printf("Nothing to undo\\n");
        return;
    }

    redoStack[++rTop] = current;
    current = undoStack[uTop--];

    printf("Current value = %d\\n", current);
}

void redo()
{
    if(rTop == -1)
    {
        printf("Nothing to redo\\n");
        return;
    }

    undoStack[++uTop] = current;
    current = redoStack[rTop--];

    printf("Current value = %d\\n", current);
}

void perform(int x)
{
    if(uTop < SIZE - 1)
        undoStack[++uTop] = current;

    current = x;
    rTop = -1;

    printf("Current value = %d\\n", current);
}

int main()
{
    int ch, x;

    do
    {
        printf("\\n1.Perform 2.Undo 3.Redo 4.Display 5.Exit\\n");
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
            case 4: printf("Current = %d\\n", current); break;
            case 5: break;
            default: printf("Invalid choice\\n");
        }

    } while(ch != 5);

    return 0;
}`
  }
];
