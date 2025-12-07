const mongoose = require('mongoose');
const Doctor = require('./doctor');

mongoose.connect('mongodb://127.0.0.1:27017/citycare', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const doctors = [
  { name: "Dr. Ananya Mehta", specialization: "General Physician", experience: 10, phone: "9876543211", symptomsTreated: ["Fever", "Cough", "Headache"] },
  { name: "Dr. Rajesh Singh", specialization: "Cardiologist", experience: 12, phone: "9876543222", symptomsTreated: ["Chest Pain", "Shortness of Breath"] },
  { name: "Dr. Priya Sharma", specialization: "Dermatologist", experience: 8, phone: "9876543233", symptomsTreated: ["Rash", "Itching", "Acne"] },
  { name: "Dr. Amit Verma", specialization: "Neurologist", experience: 15, phone: "9876543244", symptomsTreated: ["Headache", "Dizziness", "Seizures"] },
  { name: "Dr. Sneha Kapoor", specialization: "Pediatrician", experience: 7, phone: "9876543245", symptomsTreated: ["Fever", "Cough", "Vomiting"] },
  { name: "Dr. Rohan Gupta", specialization: "Orthopedic", experience: 9, phone: "9876543246", symptomsTreated: ["Back Pain", "Joint Pain", "Fracture"] },
  { name: "Dr. Meera Nair", specialization: "ENT Specialist", experience: 11, phone: "9876543247", symptomsTreated: ["Ear Pain", "Hearing Loss", "Nasal Congestion"] },
  { name: "Dr. Karan Malhotra", specialization: "Ophthalmologist", experience: 13, phone: "9876543248", symptomsTreated: ["Eye Pain", "Blurred Vision", "Red Eyes"] },
  { name: "Dr. Anjali Desai", specialization: "Gynecologist", experience: 14, phone: "9876543249", symptomsTreated: ["Menstrual Pain", "Pregnancy Care", "PCOS"] },
  { name: "Dr. Vivek Iyer", specialization: "Psychiatrist", experience: 10, phone: "9876543250", symptomsTreated: ["Depression", "Anxiety", "Sleep Disorder"] },
  { name: "Dr. Tanya Rao", specialization: "General Physician", experience: 6, phone: "9876543251", symptomsTreated: ["Fever", "Cold", "Cough"] },
  { name: "Dr. Arjun Mehra", specialization: "Cardiologist", experience: 15, phone: "9876543252", symptomsTreated: ["Chest Pain", "Palpitations"] },
  { name: "Dr. Shreya Joshi", specialization: "Dermatologist", experience: 9, phone: "9876543253", symptomsTreated: ["Acne", "Eczema", "Rashes"] },
  { name: "Dr. Sameer Khanna", specialization: "Neurologist", experience: 12, phone: "9876543254", symptomsTreated: ["Migraine", "Seizures", "Dizziness"] },
  { name: "Dr. Pooja Verma", specialization: "Pediatrician", experience: 8, phone: "9876543255", symptomsTreated: ["Fever", "Diarrhea", "Vomiting"] },
  { name: "Dr. Ritesh Sharma", specialization: "Orthopedic", experience: 14, phone: "9876543256", symptomsTreated: ["Knee Pain", "Fracture", "Joint Pain"] },
  { name: "Dr. Priyanka Singh", specialization: "ENT Specialist", experience: 10, phone: "9876543257", symptomsTreated: ["Sinus Pain", "Ear Infection", "Nasal Congestion"] },
  { name: "Dr. Aditya Nair", specialization: "Ophthalmologist", experience: 11, phone: "9876543258", symptomsTreated: ["Eye Infection", "Blurred Vision", "Cataract"] },
  { name: "Dr. Shalini Gupta", specialization: "Gynecologist", experience: 12, phone: "9876543259", symptomsTreated: ["Pregnancy Care", "Menstrual Disorders"] },
  { name: "Dr. Rajiv Malhotra", specialization: "Psychiatrist", experience: 9, phone: "9876543260", symptomsTreated: ["Depression", "Stress", "Anxiety"] },
  { name: "Dr. Kavita Sharma", specialization: "General Physician", experience: 7, phone: "9876543261", symptomsTreated: ["Fever", "Cough", "Cold"] },
  { name: "Dr. Mohit Verma", specialization: "Cardiologist", experience: 13, phone: "9876543262", symptomsTreated: ["Heart Attack", "Chest Pain"] },
  { name: "Dr. Anusha Iyer", specialization: "Dermatologist", experience: 8, phone: "9876543263", symptomsTreated: ["Rash", "Itching", "Acne"] },
  { name: "Dr. Nikhil Kapoor", specialization: "Neurologist", experience: 14, phone: "9876543264", symptomsTreated: ["Headache", "Dizziness", "Seizures"] },
  { name: "Dr. Smita Rao", specialization: "Pediatrician", experience: 6, phone: "9876543265", symptomsTreated: ["Fever", "Cold", "Vomiting"] },
  { name: "Dr. Vikas Mehra", specialization: "Orthopedic", experience: 12, phone: "9876543266", symptomsTreated: ["Back Pain", "Fracture", "Joint Pain"] },
  { name: "Dr. Naina Desai", specialization: "ENT Specialist", experience: 10, phone: "9876543267", symptomsTreated: ["Ear Pain", "Nasal Congestion"] },
  { name: "Dr. Arnav Malhotra", specialization: "Ophthalmologist", experience: 11, phone: "9876543268", symptomsTreated: ["Blurred Vision", "Eye Pain"] },
  { name: "Dr. Radhika Sharma", specialization: "Gynecologist", experience: 13, phone: "9876543269", symptomsTreated: ["Menstrual Disorders", "Pregnancy Care"] },
  { name: "Dr. Kunal Verma", specialization: "Psychiatrist", experience: 9, phone: "9876543270", symptomsTreated: ["Anxiety", "Depression", "Sleep Disorder"] },
];

Doctor.insertMany(doctors)
  .then(() => {
    console.log("30 doctors added successfully!");
    mongoose.connection.close();
  })
  .catch(err => console.log(err));
