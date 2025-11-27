/*!
=========================================================
* Vision UI Free React - v1.0.0
=========================================================
*/

import Card from "@mui/material/Card";

// Vision UI Dashboard React components
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";

// React Icons
import { IoCheckmarkCircle, IoCloseCircle, IoCalendarOutline } from "react-icons/io5";

// Data
import { attendanceMetrics } from "../data/mockData";
import VerticalMetric from "./VerticalMetric";

function SummarySection() {
  return (
    <Card>
      <VuiBox p={3} sx={{ minHeight: '420px' }}>
        <VuiTypography variant="h6" color="white" fontWeight="bold" mb={4}>
          Summary
        </VuiTypography>
        <VuiBox
          display="flex"
          gap={3}
          justifyContent="center"
          alignItems="center"
          flexWrap="wrap"
        >
          <VerticalMetric
            value={attendanceMetrics.totalPresent}
            label="Total Present"
            icon={<IoCheckmarkCircle size={16} />}
            bgColor="#0075ff"
            fillColor="#0075ff"
            iconBgColor="#0075ff"
          />
          <VerticalMetric
            value={attendanceMetrics.totalAbsent}
            label="Total Absent"
            icon={<IoCloseCircle size={16} />}
            bgColor="#e31a1a"
            fillColor="#e31a1a"
            iconBgColor="#e31a1a"
          />
          <VerticalMetric
            value={attendanceMetrics.totalLeaves}
            label="Total Leaves"
            icon={<IoCalendarOutline size={16} />}
            bgColor="#ffb547"
            fillColor="#ffb547"
            iconBgColor="#ffb547"
          />
        </VuiBox>
      </VuiBox>
    </Card>
  );
}

export default SummarySection;


