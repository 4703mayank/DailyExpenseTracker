package com.expenseTracker;

import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        ExpenseDAO dao = new ExpenseDAO();
        Scanner sc = new Scanner(System.in);

        while (true) {
            System.out.println("\n===== Daily Expense Tracker =====");
            System.out.println("1. Add Expense");
            System.out.println("2. View Expenses");
            System.out.println("3. Update Expense");
            System.out.println("4. Delete Expense");
            System.out.println("5. Exit");
            System.out.print("Choose option: ");
            int choice = sc.nextInt();
            sc.nextLine();

            switch (choice) {
                case 1:
                    System.out.print("Date (YYYY-MM-DD): ");
                    String date = sc.nextLine();
                    System.out.print("Category: ");
                    String category = sc.nextLine();
                    System.out.print("Amount: ");
                    double amount = sc.nextDouble();
                    sc.nextLine();
                    System.out.print("Description: ");
                    String desc = sc.nextLine();
                    dao.addExpense(new Expense(date, category, amount, desc));
                    break;

                case 2:
                    List<Expense> list = dao.getAllExpenses();
                    System.out.println("ID | Date | Category | Amount | Description");
                    System.out.println("-------------------------------------------");
                    for (Expense e : list) {
                        System.out.printf("%d | %s | %s | %.2f | %s\n",
                                e.getId(), e.getDate(), e.getCategory(), e.getAmount(), e.getDescription());
                    }
                    break;

                case 3:
                    System.out.print("Expense ID to Update: ");
                    int id = sc.nextInt();
                    sc.nextLine();
                    System.out.print("New Date (YYYY-MM-DD): ");
                    String newDate = sc.nextLine();
                    System.out.print("New Category: ");
                    String newCategory = sc.nextLine();
                    System.out.print("New Amount: ");
                    double newAmount = sc.nextDouble();
                    sc.nextLine();
                    System.out.print("New Description: ");
                    String newDesc = sc.nextLine();
                    dao.updateExpense(new Expense(id, newDate, newCategory, newAmount, newDesc));
                    break;

                case 4:
                    System.out.print("Expense ID to Delete: ");
                    int delId = sc.nextInt();
                    dao.deleteExpense(delId);
                    break;

                case 5:
                    System.out.println("Exiting... !");
                    System.exit(0);
                    break;

                default:
                    System.out.println("Invalid option, try again!");

            }
        }
    }
}
