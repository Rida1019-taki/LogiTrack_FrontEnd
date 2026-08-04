import "./DashboardCard.css";

export default function DashboardCard({

                                          title,
                                          value

                                      }){

    return(

        <div className="dashboard-card">

            <h4>{title}</h4>

            <h1>{value}</h1>

        </div>

    )

}