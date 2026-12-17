import React, { useEffect, useState } from "react";
import "./application.css"
interface job{
        id:number;
        company:string;
        position:string;
        location:string;
        salary:number|null;
        status: statusType
        appliedDate:string;
        notes:string
    }
type statusType = "Applied"|"Interview"|"Accepted"|"Rejected";


function Application(){
    const[editid,setEditid] = useState<number>(0)
    const[company,setCompany] = useState<string>("")
    const[position,setPosition] = useState<string>("")
    const[location,setLocation] = useState<string>("")
    const[salary,setSalary] = useState<number|null>(null)
    const[status,setStatus] = useState<statusType>("Applied")
    const[notes,setNotes] = useState<string>("")
    const[searchname,setSearchname] = useState<string>("")
    const[searchstatus,setSearchstatus] = useState<statusType|"All">("All")
    const[sortvalue,setSortvalue] = useState<string>("")
    const intialJobs: job[] = [ {
        
        id: 1,
        company: "Google",
        position: "Frontend Developer",
        location: "London, UK",
        salary: 65000,
        status: "Interview",
        appliedDate: "2026-12-01",
        notes: "Technical interview scheduled."
    },
    {
        id: 2,
        company: "Microsoft",
        position: "React Developer",
        location: "Remote",
        salary: 58000,
        status: "Applied",
        appliedDate: "2026-12-03",
        notes: "Waiting for recruiter response."
    },
    {
        id: 3,
        company: "Amazon",
        position: "Software Engineer",
        location: "Berlin, Germany",
        salary: 72000,
        status: "Rejected",
        appliedDate: "2026-11-25",
        notes: "Rejected after initial screening."
    },
    {
        id: 4,
        company: "Vodafone",
        position: "Junior React Developer",
        location: "Cairo, Egypt",
        salary: 30000,
        status: "Accepted",
        appliedDate: "2026-12-05",
        notes: "Offer received!"
    },
    {
        id: 5,
        company: "Siemens",
        position: "Frontend Engineer",
        location: "Munich, Germany",
        salary: 62000,
        status: "Applied",
        appliedDate: "2026-12-06",
        notes: ""
    },
    {
        id: 6,
        company: "IBM",
        position: "Full Stack Developer",
        location: "Remote",
        salary: null,
        status: "Interview",
        appliedDate: "2026-12-07",
        notes: "First interview completed."
    },
    {
        id: 7,
        company: "Oracle",
        position: "Software Developer",
        location: "Dubai, UAE",
        salary: 55000,
        status: "Applied",
        appliedDate: "2026-12-08",
        notes: "Applied through company website."
    },
    {
        id: 8,
        company: "ENPPI",
        position: "Software Engineer",
        location: "Cairo, Egypt",
        salary: null,
        status: "Rejected",
        appliedDate: "2026-12-09",
        notes: ""
    }]
    const[jobs,setJobs] = useState<job[]>(()=> {const savedJobs = localStorage.getItem("jobs"); if(savedJobs){return JSON.parse(savedJobs) as job[];} return intialJobs})
    useEffect(()=>{localStorage.setItem("jobs",JSON.stringify(jobs))},[jobs])    

const displayedJobs = [...jobs]
    .filter(job =>
        job.company.toLowerCase().includes(searchname.toLowerCase()) &&
        (searchstatus === "All" || job.status === searchstatus)
    )
    .sort((a, b) => {
        switch (sortvalue) {
            case "Date (most recent)":
                return new Date(b.appliedDate).getTime() -
                       new Date(a.appliedDate).getTime();

            case "Date (oldest)":
                return new Date(a.appliedDate).getTime() -
                       new Date(b.appliedDate).getTime();

            case "Salary(highest)":
                return (b.salary ?? -Infinity) -
                       (a.salary ?? -Infinity);

            case "Salary(Lowest)":
                return (a.salary ?? Infinity) -
                       (b.salary ?? Infinity);

            default:
                return 0;
        }
    });

    function handleChangeCompany(event:React.ChangeEvent<HTMLInputElement>){
       setCompany(event.target.value) 
    }
    function handleChangePosition(event:React.ChangeEvent<HTMLInputElement>){
        setPosition(event.target.value)
    }
    function handleChangeLocation(event:React.ChangeEvent<HTMLInputElement>){
        setLocation(event.target.value)
    }
    function handleChangeSalary(event:React.ChangeEvent<HTMLInputElement>){
        setSalary(Number(event.target.value))
    }
    function handleChangeStatus(event:React.ChangeEvent<HTMLSelectElement>){
        setStatus(event.target.value as statusType)
    }
    function handleChangeNotes(event:React.ChangeEvent<HTMLTextAreaElement>){
        setNotes(event.target.value)
    }

    function addJob(){
        const newJob:job = {
            id:Date.now(),
            company:company,
            position:position,
            location:location,
            salary:salary,
            status:status,
            appliedDate: new Date().toISOString().split("T")[0],
            notes:notes

        }
        setJobs(j=>[...j,newJob])
        

        setCompany("")
        setPosition("")
        setLocation("")
        setSalary(null)
        setStatus("Applied")
        setNotes("")
        setEditid(0)
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>){
        event.preventDefault();
        if(editid === 0){
            addJob()
        }
        else{
            setJobs(jobs=>jobs.map(job=>job.id===editid?{...job,company,position,location,salary,status,notes}:job))
            setCompany("")
            setPosition("")
            setLocation("")
            setSalary(null)
            setStatus("Applied")
            setNotes("")
            setEditid(0)
        }
        
    }
    function deleteJob(id:number){
        setJobs(jobs.filter((job)=>job.id !==id))
    }
    function selectJob(id:number){
        const selectedjob = jobs.find(job =>job.id === id)
        if(!selectedjob) return;
        setEditid(selectedjob.id)
        setCompany(selectedjob.company)
        setPosition(selectedjob.position)
        setLocation(selectedjob.location)
        setSalary(selectedjob.salary)
        setStatus(selectedjob.status)
        setNotes(selectedjob.notes)
    }
    function handleChangeSearchStatus(event:React.ChangeEvent<HTMLSelectElement>){
        setSearchstatus(event.target.value as statusType | "All")
    }
    function handleChangeSearchName(event:React.ChangeEvent<HTMLInputElement>){
        setSearchname(event.target.value)
    }
    function handleChangeSortValue(event:React.ChangeEvent<HTMLSelectElement>){
        setSortvalue(event.target.value)
    }



return (
    <main className="app-shell">

        {/* HEADER */}
        <header className="top-header">
            <div>
                <p className="eyebrow">CAREER MANAGEMENT</p>
                <h1>Job Application Tracker</h1>
                <p className="header-subtitle">
                    Manage your applications. Track your career progress.
                </p>
            </div>

            <div className="header-icon">JT</div>
        </header>


        {/* ADD / EDIT APPLICATION */}
        <section className="form-panel">

            <div className="section-heading">
                <div>
                    <p className="eyebrow">APPLICATION DETAILS</p>
                    <h2>
                        {editid === 0 ? "Add New Application" : "Edit Application"}
                    </h2>
                </div>

                <span className="section-icon">＋</span>
            </div>

            <form onSubmit={handleSubmit} className="application-form">

                <div className="field">
                    <label>Company</label>
                    <input
                        type="text"
                        required
                        onChange={handleChangeCompany}
                        value={company}
                        placeholder="e.g. Google"
                    />
                </div>

                <div className="field">
                    <label>Position</label>
                    <input
                        type="text"
                        required
                        onChange={handleChangePosition}
                        value={position}
                        placeholder="e.g. Frontend Developer"
                    />
                </div>

                <div className="field">
                    <label>Location</label>
                    <input
                        type="text"
                        required
                        onChange={handleChangeLocation}
                        value={location}
                        placeholder="e.g. Cairo, Egypt"
                    />
                </div>

                <div className="field">
                    <label>Salary</label>
                    <input
                        type="number"
                        onChange={handleChangeSalary}
                        min={0}
                        value={salary ?? ""}
                        placeholder="Enter salary"
                    />
                </div>

                <div className="field">
                    <label>Status</label>
                    <select
                        required
                        onChange={handleChangeStatus}
                        value={status}
                    >
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>

                <div className="field full-width">
                    <label>Notes</label>
                    <textarea
                        onChange={handleChangeNotes}
                        value={notes}
                        placeholder="Add some notes about this application..."
                    />
                </div>

                <div className="form-actions">
                    <button type="submit">
                        {editid === 0 ? "Add Application" : "Save Changes"}
                    </button>

                    <button
                        type="reset"
                        onClick={() => {
                            setCompany("");
                            setPosition("");
                            setLocation("");
                            setSalary(null);
                            setStatus("Applied");
                            setNotes("");
                            setEditid(0);
                        }}
                    >
                        Clear Form
                    </button>
                </div>

            </form>
        </section>


        {/* APPLICATIONS */}
        <section className="applications-panel">

            <div className="section-heading">
                <div>
                    <p className="eyebrow">YOUR PIPELINE</p>
                    <h2>Applications</h2>
                </div>

                <span className="count-badge">
                    {jobs.length} Total
                </span>
            </div>


            {/* SEARCH AND SORT */}
            <div className="toolbar">

                <div className="toolbar-group">
                    <label>Search Company</label>
                    <input
                        type="text"
                        onChange={handleChangeSearchName}
                        value={searchname}
                        placeholder="Search by company name..."
                    />
                </div>

                <div className="toolbar-group">
                    <label>Filter by Status</label>
                    <select
                        onChange={handleChangeSearchStatus}
                        value={searchstatus}
                    >
                        <option value="All">All Statuses</option>
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                    </select>

                    <button
                        type="button"
                        className="clear-button"
                        onClick={() => {
                            setSearchname("");
                            setSearchstatus("All");
                        }}
                    >
                        Clear Search
                    </button>
                </div>

                <div className="toolbar-group">
                    <label>Sort Applications</label>
                    <select
                        value={sortvalue}
                        onChange={handleChangeSortValue}
                    >
                        <option value="">Default Order</option>
                        <option value="Date (most recent)">
                            Date (most recent)
                        </option>
                        <option value="Date (oldest)">
                            Date (oldest)
                        </option>
                        <option value="Salary(highest)">
                            Salary (highest to lowest)
                        </option>
                        <option value="Salary(Lowest)">
                            Salary (lowest to highest)
                        </option>
                    </select>

                    <button
                        type="button"
                        className="clear-button"
                        onClick={() => setSortvalue("")}
                    >
                        Clear Sorting
                    </button>
                </div>

            </div>


            {/* JOB APPLICATIONS LIST */}
            <div className="jobs-grid">

                {displayedJobs.length > 0 ? (

                    displayedJobs.map((job) => (

                        <div key={job.id} className="job-card">

                            <h3>{job.company}</h3>

                            <p><strong>ID:</strong> {job.id}</p>

                            <p>
                                <strong>Position:</strong> {job.position}
                            </p>

                            <p>
                                <strong>Location:</strong> {job.location}
                            </p>

                            <p>
                                <strong>Salary:</strong>{" "}
                                {job.salary ?? "Not specified"}
                            </p>

                            <p>
                                <strong>Status:</strong>{" "}
                                <span className={`status-badge status-${job.status.toLowerCase()}`}>
                                    {job.status}
                                </span>
                            </p>

                            <p>
                                <strong>Applied Date:</strong> {job.appliedDate}
                            </p>

                            <p>
                                <strong>Notes:</strong> {job.notes || "No notes"}
                            </p>

                            <div className="job-actions">

                                <button
                                    type="button"
                                    className="delete-button"
                                    onClick={() => deleteJob(job.id)}
                                >
                                    Delete
                                </button>

                                <button
                                    type="button"
                                    className="edit-button"
                                    onClick={() => selectJob(job.id)}
                                >
                                    Edit Application
                                </button>

                            </div>

                        </div>

                    ))

                ) : (

                    <div className="empty-state">
                        <h3>No applications found</h3>
                        <p>Try changing your search or filter settings.</p>
                    </div>

                )}

            </div>

        </section>


        {/* STATISTICS */}
        <section className="applications-panel">

            <div className="section-heading">
                <div>
                    <p className="eyebrow">PERFORMANCE OVERVIEW</p>
                    <h2>Application Statistics</h2>
                </div>
            </div>

            <div className="jobs-grid">

                <div className="job-card">
                    <p>Total Applications</p>
                    <h2>{jobs.length}</h2>
                </div>

                <div className="job-card">
                    <p>Interviews</p>
                    <h2>{jobs.filter(job => job.status === "Interview").length}</h2>
                </div>

                <div className="job-card">
                    <p>Accepted</p>
                    <h2>{jobs.filter(job => job.status === "Accepted").length}</h2>
                </div>

                <div className="job-card">
                    <p>Rejected</p>
                    <h2>{jobs.filter(job => job.status === "Rejected").length}</h2>
                </div>

            </div>

        </section>

    </main>
);
}

export default Application