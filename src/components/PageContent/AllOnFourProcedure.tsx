import {
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  Paper,
} from "@mui/material";
import { useTranslations } from "next-intl";
import { TreatmentsPageTranslations } from "@/types";

const AllOnFourProcedure = () => {
  const t = useTranslations("Blog.ALLONFOURPROCEDURE");

  return (
    <Box p={2}>
      <Typography align="center" color="#388E3C" variant="h4" gutterBottom>
      {t(`MainContent.title`)}
      </Typography>
      <Typography gutterBottom>
                {t(`MainContent.item1`)}
      </Typography>
      <Typography gutterBottom>
                {t(`MainContent.item2`)}
      </Typography>
      <Typography gutterBottom>
                {t(`MainContent.item3`)}
      </Typography>
      <Typography gutterBottom>
                {t(`MainContent.item4`)}
      </Typography>
      <Typography gutterBottom>
                {t(`MainContent.item5`)}
      </Typography>
      <Typography gutterBottom>
                {t(`MainContent.item6`)}
      </Typography>
    </Box>
  );
};

export default AllOnFourProcedure;
