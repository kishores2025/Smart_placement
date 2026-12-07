package com.college.placement.controller;
import com.college.placement.model.PlacementRecord;
import com.college.placement.repository.PlacementRecordRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController
@RequestMapping("/api/placement")
@CrossOrigin(origins="*")
public class PlacementController {
 private final PlacementRecordRepository repository;
 public PlacementController(PlacementRecordRepository repository){this.repository=repository;}
 @GetMapping("/stats")
 public Map<String,Object> stats(){
  Map<String,Object> result=new LinkedHashMap<>();
  result.put("totalPlacementRecords",repository.count());
  result.put("departments",repository.findAll().stream().map(PlacementRecord::getDepartment).distinct().toList());
  return result;
 }
 @GetMapping("/eligibility")
 public Map<String,Object> eligibility(@RequestParam double cgpa,@RequestParam(defaultValue="0") int backlogs){
  List<PlacementRecord> eligible=repository.findAll().stream()
   .filter(p->cgpa>=p.getMinimumCgpa() && backlogs<=p.getMaximumBacklogs()).toList();
  return Map.of("eligibleCount",eligible.size(),"eligibleRecords",eligible);
 }
 @GetMapping("/records") public List<PlacementRecord> all(){return repository.findAll();}
 @GetMapping("/records/{id}") public ResponseEntity<PlacementRecord> one(@PathVariable Long id){return repository.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());}
 @PostMapping("/records") public PlacementRecord create(@RequestBody PlacementRecord record){return repository.save(record);}
 @PutMapping("/records/{id}") public ResponseEntity<PlacementRecord> update(@PathVariable Long id,@RequestBody PlacementRecord value){
  return repository.findById(id).map(old->{old.setCompanyName(value.getCompanyName());old.setRoleName(value.getRoleName());old.setMinimumCgpa(value.getMinimumCgpa());old.setMaximumBacklogs(value.getMaximumBacklogs());old.setDepartment(value.getDepartment());old.setLastDate(value.getLastDate());return ResponseEntity.ok(repository.save(old));}).orElse(ResponseEntity.notFound().build());
 }
 @DeleteMapping("/records/{id}") public ResponseEntity<Void> delete(@PathVariable Long id){if(!repository.existsById(id))return ResponseEntity.notFound().build();repository.deleteById(id);return ResponseEntity.noContent().build();}
}
