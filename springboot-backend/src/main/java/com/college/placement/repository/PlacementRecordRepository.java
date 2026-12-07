package com.college.placement.repository;
import com.college.placement.model.PlacementRecord;
import org.springframework.data.jpa.repository.JpaRepository;
public interface PlacementRecordRepository extends JpaRepository<PlacementRecord,Long> { long countByDepartment(String department); }
