# AVL Tree and Balanced BST – Assignment Documentation

This document discusses the complexity of Binary Search Tree operations, the need for balanced BSTs, AVL imbalance detection, four AVL rotation cases, comparison with Red-Black tree, and the reason Java uses Red-Black tree instead of AVL.

---

## 1. Time Complexity of Main Operations in BST

A Binary Search Tree organizes data in ordered form where  
left subtree < root < right subtree.

### Complexity Analysis

| Operation | Average Case | Worst Case |
|-----------|--------------|------------|
| Search    | O(log n)     | O(n)       |
| Insert    | O(log n)     | O(n)       |
| Delete    | O(log n)     | O(n)       |

### Cause of Worst Case

If elements are inserted in sorted order:

10, 20, 30, 40, 50

the BST becomes skewed and behaves like a linked list.  
Tree height becomes n, so operations take O(n) time.

---

## 2. Need for Balanced BST

Balanced BSTs are required to:

- Maintain height approximately log n  
- Guarantee O(log n) operations  
- Avoid performance degradation  
- Support real applications like indexing and collections

Examples: AVL Tree, Red-Black Tree, B-Tree.

---

## 3. How AVL Tree Detects Imbalance

AVL tree uses Balance Factor (BF):

BF = height(left subtree) – height(right subtree)

Valid range: -1, 0, +1

If:

- BF > 1  → left heavy  
- BF < -1 → right heavy  

the node is imbalanced and rotation is required.

### Detection Process

1. Insert or delete node  
2. Update heights from bottom to top  
3. Compute BF for each ancestor  
4. Identify imbalance case  
5. Perform suitable rotation

---

## 4. Four Imbalance Cases in AVL Tree

### (1) LL Case – Left Left  
Insertion in left subtree of left child  
Solution: Right Rotation

        z
       /
      y
     /
    x

---

### (2) RR Case – Right Right  
Insertion in right subtree of right child  
Solution: Left Rotation

    z
     \
      y
       \
        x

---

### (3) LR Case – Left Right  
Insertion in right subtree of left child  
Solution:  
1. Left rotation on child  
2. Right rotation on node

---

### (4) RL Case – Right Left  
Insertion in left subtree of right child  
Solution:  
1. Right rotation on child  
2. Left rotation on node

---

## 5. Comparison: AVL Tree vs Red-Black Tree

| Parameter | AVL Tree | Red-Black Tree |
|-----------|----------|----------------|
| Balance | Strict | Loose |
| Height | Smaller | Slightly larger |
| Search | Faster | Slower |
| Insert/Delete | Slower | Faster |
| Rotations | More | Fewer |
| Suitable For | Read heavy | Write heavy |

### When to Choose AVL?

- Search-intensive systems  
- Database indexing  
- Static or rarely updated data

### When to Choose Red-Black?

- Frequent insert and delete  
- Dynamic collections  
- General purpose libraries

---

## 6. Why Java Uses Red-Black Tree Instead of AVL

Java collections such as TreeMap, TreeSet and HashMap (after Java 8) use Red-Black tree.

### Reasons

1. Fewer Rotations  
AVL enforces strict balance and needs many rotations.  
Red-Black allows small imbalance and performs faster updates.

2. Better for Dynamic Data  
Collections undergo frequent modifications.  
Insert and delete performance is critical.

3. Amortized Efficiency  
AVL gives faster search but costly maintenance.  
Red-Black gives balanced overall throughput.

4. Real-World Workload  
Applications perform more updates than pure searches,  
so Red-Black provides better practical speed.

### Conclusion

Java prefers:

faster modification with acceptable search  
over  
perfect balance with high rotation cost

Therefore Red-Black tree is used.

---

## Summary

- BST may degrade to O(n)  
- Balanced BST ensures O(log n)  
- AVL detects imbalance using BF  
- Four cases: LL, RR, LR, RL  
- AVL gives better search performance  
- Red-Black gives better update performance  
- Java uses Red-Black for efficiency


