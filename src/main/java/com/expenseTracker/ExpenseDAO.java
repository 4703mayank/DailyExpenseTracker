package com.expenseTracker;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class ExpenseDAO {
    public void addExpense(Expense expense) {
        String query = "INSERT INTO expenses (date, category, amount, description) VALUES (?, ?, ?, ?)";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(query)) {
            ps.setDate(1, Date.valueOf(expense.getDate()));
            ps.setString(2, expense.getCategory());
            ps.setDouble(3, expense.getAmount());
            ps.setString(4, expense.getDescription());
            ps.executeUpdate();
            System.out.println("Expense Added!");
        } catch (SQLException e) {
            System.out.println(" Error " + e.getMessage());
        }
    }

    public List<Expense> getAllExpenses() {
        List<Expense> list = new ArrayList<>();
        String query = "SELECT * FROM expenses";
        try (Connection conn = DBConnection.getConnection();
             Statement st = conn.createStatement();
             ResultSet rs = st.executeQuery(query)) {
            while (rs.next()) {
                list.add(new Expense(
                        rs.getInt("id"),
                        rs.getDate("date").toString(),
                        rs.getString("category"),
                        rs.getDouble("amount"),
                        rs.getString("description")
                ));
            }
        } catch (SQLException e) {
            System.out.println("Error " + e.getMessage());
        }
        return list;
    }

    public void updateExpense(Expense exp) {
        String query = "UPDATE expenses SET date=?, category=?, amount=?, description=? WHERE id=?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(query)) {
            ps.setDate(1, Date.valueOf(exp.getDate()));
            ps.setString(2, exp.getCategory());
            ps.setDouble(3, exp.getAmount());
            ps.setString(4, exp.getDescription());
            ps.setInt(5, exp.getId());
            int rows = ps.executeUpdate();
            if (rows > 0) System.out.println("Updated!");
            else System.out.println("Invalid ID");
        } catch (SQLException e) {
            System.out.println("Error" + e.getMessage());
        }
    }

    public void deleteExpense(int id) {
        String query = "DELETE FROM expenses WHERE id=?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(query)) {
            ps.setInt(1, id);
            int rows = ps.executeUpdate();
            if (rows > 0) System.out.println("Deleted!");
            else System.out.println("Invalid ID");
        } catch (SQLException e) {
            System.out.println("Error" + e.getMessage());
        }
    }
}

