import Map "mo:core/Map";
import List "mo:core/List";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Types
  type BookingStatus = { #pending; #confirmed; #completed; #cancelled };
  type ProfessionalStatus = { #pending; #approved; #rejected };
  type BlogStatus = { #draft; #published };

  public type Service = {
    id : Nat;
    name : Text;
    description : Text;
    baseFeeINR : Nat;
    category : Text;
  };

  public type Booking = {
    id : Nat;
    clientId : Principal;
    serviceId : Nat;
    professionalId : ?Principal;
    clientName : Text;
    clientPhone : Text;
    clientCity : Text;
    preferredDate : Text;
    preferredTime : Text;
    notes : Text;
    status : BookingStatus;
    totalFeeINR : Nat;
    createdAt : Int;
  };

  public type ProfessionalProfile = {
    id : Nat;
    principal : Principal;
    name : Text;
    specialization : Text;
    city : Text;
    qualifications : Text;
    experience : Text;
    contactPhone : Text;
    feeINR : Nat;
    bio : Text;
    status : ProfessionalStatus;
    createdAt : Int;
  };

  public type BlogPost = {
    id : Nat;
    authorId : Principal;
    authorName : Text;
    title : Text;
    content : Text;
    category : Text;
    status : BlogStatus;
    createdAt : Int;
    updatedAt : Int;
  };

  public type FranchiseEnquiry = {
    id : Nat;
    name : Text;
    city : Text;
    investmentCapacity : Text;
    contactPhone : Text;
    email : Text;
    message : Text;
    createdAt : Int;
  };

  public type BookingInput = {
    serviceId : Nat;
    clientName : Text;
    clientPhone : Text;
    clientCity : Text;
    preferredDate : Text;
    preferredTime : Text;
    notes : Text;
  };

  public type ProfessionalInput = {
    name : Text;
    specialization : Text;
    city : Text;
    qualifications : Text;
    experience : Text;
    contactPhone : Text;
    feeINR : Nat;
    bio : Text;
  };

  public type BlogInput = {
    title : Text;
    content : Text;
    category : Text;
  };

  public type FranchiseEnquiryInput = {
    name : Text;
    city : Text;
    investmentCapacity : Text;
    contactPhone : Text;
    email : Text;
    message : Text;
  };

  public type UserProfile = {
    name : Text;
    role : Text;
  };

  module Booking {
    public func compare(book1 : Booking, book2 : Booking) : Order.Order {
      Nat.compare(book1.id, book2.id);
    };
  };

  module ProfessionalProfile {
    public func compare(prof1 : ProfessionalProfile, prof2 : ProfessionalProfile) : Order.Order {
      Nat.compare(prof1.id, prof2.id);
    };
  };

  module BlogPost {
    public func compare(blog1 : BlogPost, blog2 : BlogPost) : Order.Order {
      Nat.compare(blog1.id, blog2.id);
    };
  };

  module FranchiseEnquiry {
    public func compare(enq1 : FranchiseEnquiry, enq2 : FranchiseEnquiry) : Order.Order {
      Nat.compare(enq1.id, enq2.id);
    };
  };

  let bookings = Map.empty<Nat, Booking>();
  let professionals = Map.empty<Nat, ProfessionalProfile>();
  let blogs = Map.empty<Nat, BlogPost>();
  let franchiseEnquiries = Map.empty<Nat, FranchiseEnquiry>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextBookingId = 1;
  var nextProfessionalId = 1;
  var nextBlogId = 1;
  var nextFranchiseEnquiryId = 1;

  let services : [Service] = [
    {
      id = 1;
      name = "E Medical Consultation";
      description = "Online consultation with certified medical professionals.";
      baseFeeINR = 500;
      category = "Medical";
    },
    {
      id = 2;
      name = "Yoga & Wellness Retreat";
      description = "Personalized yoga and wellness sessions at home.";
      baseFeeINR = 1500;
      category = "Wellness";
    },
    {
      id = 3;
      name = "Physiotherapy";
      description = "Physiotherapy sessions with licensed professionals.";
      baseFeeINR = 1000;
      category = "Medical";
    },
    {
      id = 4;
      name = "Home Nurse";
      description = "Qualified nursing professionals for home care.";
      baseFeeINR = 2000;
      category = "Medical";
    },
    {
      id = 5;
      name = "Personal Trainer & Diet";
      description = "Customized fitness and diet plans with professionals.";
      baseFeeINR = 1200;
      category = "Fitness";
    },
    {
      id = 6;
      name = "Post Surgery Care";
      description = "Comprehensive post-surgery care at home.";
      baseFeeINR = 2500;
      category = "Medical";
    },
    {
      id = 7;
      name = "Palliative Care";
      description = "Specialized care for patients with serious illnesses.";
      baseFeeINR = 3000;
      category = "Medical";
    },
    {
      id = 8;
      name = "Elderly Care";
      description = "Professional care for elderly at home.";
      baseFeeINR = 1800;
      category = "Medical";
    },
    {
      id = 9;
      name = "Medical Equipments";
      description = "Rental and purchase of medical equipment.";
      baseFeeINR = 800;
      category = "Medical";
    },
    {
      id = 10;
      name = "Medical Event Planning";
      description = "Planning and management of medical events.";
      baseFeeINR = 5000;
      category = "Service";
    },
    {
      id = 11;
      name = "Wedding Planning";
      description = "Comprehensive wedding planning services.";
      baseFeeINR = 15000;
      category = "Service";
    },
  ];

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Helper function to check if caller is an approved professional
  func isApprovedProfessional(caller : Principal) : Bool {
    let professionalsList = professionals.values().toArray();
    for (prof in professionalsList.vals()) {
      if (prof.principal == caller and prof.status == #approved) {
        return true;
      };
    };
    false;
  };

  // Service Catalog
  public query ({ caller }) func getServices() : async [Service] {
    services;
  };

  // Booking Management
  public shared ({ caller }) func createBooking(input : BookingInput) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only clients can create bookings");
    };

    let booking : Booking = {
      id = nextBookingId;
      clientId = caller;
      serviceId = input.serviceId;
      professionalId = null;
      clientName = input.clientName;
      clientPhone = input.clientPhone;
      clientCity = input.clientCity;
      preferredDate = input.preferredDate;
      preferredTime = input.preferredTime;
      notes = input.notes;
      status = #pending;
      totalFeeINR = 0;
      createdAt = Time.now();
    };

    bookings.add(nextBookingId, booking);
    nextBookingId += 1;
    booking.id;
  };

  public shared ({ caller }) func updateBookingStatus(bookingId : Nat, status : BookingStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update booking status");
    };

    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        let updatedBooking = { booking with status };
        bookings.add(bookingId, updatedBooking);
      };
    };
  };

  public query ({ caller }) func getMyBookings() : async [Booking] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only clients can view their bookings");
    };

    let filtered = bookings.values().toArray().filter(
      func(booking) {
        booking.clientId == caller;
      }
    );
    filtered.sort();
  };

  public query ({ caller }) func getAllBookings() : async [Booking] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all bookings");
    };

    bookings.values().toArray().sort();
  };

  // Professional Profiles
  public shared ({ caller }) func registerProfessional(input : ProfessionalInput) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can register as professionals");
    };

    let profile : ProfessionalProfile = {
      id = nextProfessionalId;
      principal = caller;
      name = input.name;
      specialization = input.specialization;
      city = input.city;
      qualifications = input.qualifications;
      experience = input.experience;
      contactPhone = input.contactPhone;
      feeINR = input.feeINR;
      bio = input.bio;
      status = #pending;
      createdAt = Time.now();
    };

    professionals.add(nextProfessionalId, profile);
    nextProfessionalId += 1;
    profile.id;
  };

  public shared ({ caller }) func approveProfessional(professionalId : Nat, status : ProfessionalStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can approve professionals");
    };

    switch (professionals.get(professionalId)) {
      case (null) { Runtime.trap("Professional not found") };
      case (?profile) {
        let updatedProfile = { profile with status };
        professionals.add(professionalId, updatedProfile);
      };
    };
  };

  public query ({ caller }) func getApprovedProfessionals() : async [ProfessionalProfile] {
    let filtered = professionals.values().toArray().filter(
      func(profile) {
        profile.status == #approved;
      }
    );
    filtered.sort();
  };

  // Blog Posts
  public shared ({ caller }) func createBlog(input : BlogInput) : async Nat {
    // Admin and approved professionals can create blog posts
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);
    let isProfessional = isApprovedProfessional(caller);
    
    if (not (isAdmin or isProfessional)) {
      Runtime.trap("Unauthorized: Only admins and approved professionals can create blogs");
    };

    let blog : BlogPost = {
      id = nextBlogId;
      authorId = caller;
      authorName = "";
      title = input.title;
      content = input.content;
      category = input.category;
      status = #draft;
      createdAt = Time.now();
      updatedAt = Time.now();
    };

    blogs.add(nextBlogId, blog);
    nextBlogId += 1;
    blog.id;
  };

  public shared ({ caller }) func publishBlog(blogId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can publish blogs");
    };

    switch (blogs.get(blogId)) {
      case (null) { Runtime.trap("Blog post not found") };
      case (?blog) {
        let updatedBlog = { blog with status = #published; updatedAt = Time.now() };
        blogs.add(blogId, updatedBlog);
      };
    };
  };

  public query ({ caller }) func getPublishedBlogs() : async [BlogPost] {
    let filtered = blogs.values().toArray().filter(
      func(blog) {
        blog.status == #published;
      }
    );
    filtered.sort();
  };

  // Franchise Enquiries
  public shared ({ caller }) func submitFranchiseEnquiry(input : FranchiseEnquiryInput) : async Nat {
    // Anyone can submit a franchise enquiry (no authorization check)
    let enquiry : FranchiseEnquiry = {
      id = nextFranchiseEnquiryId;
      name = input.name;
      city = input.city;
      investmentCapacity = input.investmentCapacity;
      contactPhone = input.contactPhone;
      email = input.email;
      message = input.message;
      createdAt = Time.now();
    };

    franchiseEnquiries.add(nextFranchiseEnquiryId, enquiry);
    nextFranchiseEnquiryId += 1;
    enquiry.id;
  };

  public query ({ caller }) func getAllFranchiseEnquiries() : async [FranchiseEnquiry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all enquiries");
    };

    franchiseEnquiries.values().toArray().sort();
  };
};
