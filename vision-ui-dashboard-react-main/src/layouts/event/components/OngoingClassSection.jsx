/*!
=========================================================
* Vision UI Free React - v1.0.0
=========================================================
*/

import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";

// Vision UI Dashboard React components
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";
import VuiProgress from "components/VuiProgress";

function OngoingClassSection() {
  const ongoingClasses = [
    {
      name: "UI Design Basic",
      progress: 75,
      color: "success",
    },
    {
      name: "Fullstack Developer",
      progress: 50,
      color: "warning",
    },
  ];

  return (
    <VuiBox>
      <VuiTypography variant="h6" color="white" fontWeight="bold" mb={2}>
        Ongoing Class
      </VuiTypography>
      <Grid container spacing={2}>
        {ongoingClasses.map((classItem, index) => (
          <Grid item xs={12} sm={6} key={index}>
            <Card>
              <VuiBox p={2.5}>
                <VuiBox display="flex" justifyContent="space-between" alignItems="center" mb={1.5}>
                  <VuiTypography variant="h6" color="white" fontWeight="bold">
                    {classItem.progress}%
                  </VuiTypography>
                  <VuiTypography variant="button" color="text" sx={{ cursor: "pointer" }}>
                    ›
                  </VuiTypography>
                </VuiBox>
                <VuiTypography variant="button" color="text" fontWeight="medium" mb={1.5}>
                  {classItem.name}
                </VuiTypography>
                <VuiProgress value={classItem.progress} color={classItem.color} />
              </VuiBox>
            </Card>
          </Grid>
        ))}
      </Grid>
    </VuiBox>
  );
}

export default OngoingClassSection;


