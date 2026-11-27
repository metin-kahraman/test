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
  
  const TreatmansFrenectomy = () => {
    const t = useTranslations("Treatmans.FRENECTOMY");
  
    return (
      <Box p={2}>

<img
        style={{
          borderRadius: 8,
          width: '100%',
        }}
        srcSet={`/images/treatmentsPage/frenektomi.jpg`}
        src={`/images/treatmentsPage/frenektomi.jpg`}
        loading="lazy"
      />
        <Typography align="center" variant="h5" gutterBottom>
        {t(`item1.subTitle`)}
        </Typography>
        <Typography gutterBottom>
                  {t(`item1.value`)}
        </Typography>
        <Typography align="center" variant="h6" gutterBottom>
        {t(`item2.title`)}
        </Typography>
        <Typography gutterBottom>
                  {t(`item2.value`)}
        </Typography>
        <Typography gutterBottom>
                  {t(`item2.value2`)}
        </Typography>
        <Typography align="center" variant="h6" gutterBottom>
        {t(`item3.title`)}
        </Typography>
        <Typography gutterBottom>
                  {t(`item3.value`)}
        </Typography>
        <Typography gutterBottom>
                  {t(`item3.value2`)}
        </Typography>
        <Typography gutterBottom>
                  {t(`item3.value3`)}
        </Typography>
        <Typography gutterBottom>
                  {t(`item3.value4`)}
        </Typography>
        <Typography gutterBottom>
                  {t(`item3.value5`)}
        </Typography>
        <Typography align="center" variant="h6" gutterBottom>
        {t(`item4.title`)}
        </Typography>
        <Typography gutterBottom>
                  {t(`item4.value`)}
        </Typography>

        <Typography align="center" variant="h6" gutterBottom>
        {t(`item5.title`)}
        </Typography>
        <Typography gutterBottom>
                  {t(`item5.value`)}
        </Typography>

        <Typography align="center" variant="h6" gutterBottom>
        {t(`item6.title`)}
        </Typography>
        <Typography gutterBottom>
                  {t(`item6.value`)}
        </Typography>
        <Typography align="center" variant="h6" gutterBottom>
        {t(`item7.title`)}
        </Typography>
        <Typography gutterBottom>
                  {t(`item7.value`)}
        </Typography>
        <Typography align="center" variant="h6" gutterBottom>
        {t(`item8.title`)}
        </Typography>
        <Typography gutterBottom>
                  {t(`item8.value`)}
        </Typography>

      </Box>
    );
  };
  
  export default TreatmansFrenectomy;
  