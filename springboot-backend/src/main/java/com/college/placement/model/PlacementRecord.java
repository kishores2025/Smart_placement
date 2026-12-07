package com.college.placement.model;
import jakarta.persistence.*;
import java.time.LocalDate;
@Entity
public class PlacementRecord {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 private String companyName;
 private String roleName;
 private double minimumCgpa;
 private int maximumBacklogs;
 private String department;
 private LocalDate lastDate;
 public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public String getCompanyName(){return companyName;} public void setCompanyName(String v){this.companyName=v;}
 public String getRoleName(){return roleName;} public void setRoleName(String v){this.roleName=v;}
 public double getMinimumCgpa(){return minimumCgpa;} public void setMinimumCgpa(double v){this.minimumCgpa=v;}
 public int getMaximumBacklogs(){return maximumBacklogs;} public void setMaximumBacklogs(int v){this.maximumBacklogs=v;}
 public String getDepartment(){return department;} public void setDepartment(String v){this.department=v;}
 public LocalDate getLastDate(){return lastDate;} public void setLastDate(LocalDate v){this.lastDate=v;}
}
