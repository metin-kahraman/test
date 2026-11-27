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

const QuestionsToAskBeforeGettingDentalImplants = () => {
  const t = useTranslations("Blog.QuestionsToAskBeforeGettingDentalImplants");

  return (
    <Box p={2}>
      <Typography align="center" color="#388E3C" variant="h5" gutterBottom>
        {t(`title`)}
      </Typography>
      <Typography gutterBottom>
                {t(`value`)}
      </Typography>
      <Typography gutterBottom>
                {t(`value2`)}
      </Typography>
      <Typography gutterBottom>
                {t(`value3`)}
      </Typography>
      <Typography gutterBottom>
                {t(`value4`)}
      </Typography>
      <Typography gutterBottom>
                {t(`value5`)}
      </Typography>
      <Typography gutterBottom>
                {t(`value6`)}
      </Typography>
      <Typography gutterBottom>
                {t(`value7`)}
      </Typography>
      <Typography gutterBottom>
                {t(`value8`)}
      </Typography>
      <Typography gutterBottom>
                {t(`value9`)}
      </Typography>
      <Typography gutterBottom>
                {t(`value10`)}
      </Typography>
      <Typography gutterBottom>
                {t(`value11`)}
      </Typography>
      <Typography gutterBottom>
                {t(`value12`)}
      </Typography>
      <Typography gutterBottom>
                {t(`value13`)}
      </Typography>
    </Box>
  );
};

export default QuestionsToAskBeforeGettingDentalImplants;
