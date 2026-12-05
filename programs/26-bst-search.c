/*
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
