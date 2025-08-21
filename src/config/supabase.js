import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://maertwxqeogqtlbqdjxr.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hZXJ0d3hxZW9ncXRsYnFkanhyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU3ODU1NTMsImV4cCI6MjA3MTM2MTU1M30.RsVzD-utGAhmfMXwEEZhmOQP9OJdaLonZgcKr3w9UvM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Helper function to validate university email
export const isUniversityEmail = (email) => {
  // Common Romanian university domains
  const universityDomains = [
    'stud.ase.ro',
    'unibuc.ro',
    'upb.ro',
    'ubbcluj.ro',
    'umfcd.ro',
    'utcluj.ro',
    'uvt.ro',
    'uaic.ro',
    'student.upt.ro',
    'stud.ubbcluj.ro',
    's.unibuc.ro',
    'student.utcb.ro',
    'stud.upb.ro',
    'student.ubb.ro',
    'student.uaic.ro',
    'stud.ubm.ro',
    'student.unitbv.ro',
    'student.ucv.ro',
    'stud.umfcv.ro',
    'student.ub.ro',
    'stud.ub.ro',
    'student.tuiasi.ro',
    'student.ugal.ro',
    'student.umft.ro',
    'student.umfst.ro',
    'student.umfcluj.ro',
    'student.uav.ro',
    'student.uem.ro',
    'student.ulbsibiu.ro',
    'student.uoradea.ro',
    'student.upit.ro',
    'student.usv.ro',
    'student.valahia.ro',
    'student.ub.ro',
    'student.ucdc.ro',
    'student.utm.md',
    'student.upt.ro',
    'student.umfiasi.ro',
    'student.uav.ro',
    'student.univ-ovidius.ro',
    'student.ugal.ro',
    'student.utcb.ro',
    'student.ase.ro',
    'student.unitbv.ro',
    'student.umfcd.ro',
    'student.ubbcluj.ro',
    'student.uvt.ro',
    'student.upb.ro',
    'student.unibuc.ro',
    'student.utcluj.ro',
    'student.uaic.ro',
  ];
  
  const domain = email.split('@')[1];
  return universityDomains.some(uniDomain => 
    domain === uniDomain || domain.endsWith('.' + uniDomain)
  );
};