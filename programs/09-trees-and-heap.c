/* ==================== 25. BST Traversals ==================== */
/*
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

    printf("\nPreorder: ");
    preorder(root);

    printf("\nPostorder: ");
    postorder(root);

    return 0;
}


/* ==================== 26. BST Search ==================== */
/*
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
        printf("Not Found\n");
        return;
    }

    if(root->data == key)
        printf("Found\n");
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

    printf("Minimum = %d\n", root->data);
}

void maximum(struct Node *root)
{
    if(root == NULL)
        return;

    while(root->right != NULL)
        root = root->right;

    printf("Maximum = %d\n", root->data);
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
}


/* ==================== 27. BST Deletion ==================== */
/*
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
}


/* ==================== 31. Heapify ==================== */
/*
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
