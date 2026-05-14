import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Button from '@material-ui/core/Button';
import Typography from '@material-ui/core/Typography';

interface CustomPaginationProps {
  currentPage: number;
  handlePageChange: (event: unknown, page: number) => void;
  pageCount: number;
}

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(2),
    marginTop: theme.spacing(2),
  },
}));

const CustomPagination: React.FC<CustomPaginationProps> = ({
  currentPage,
  handlePageChange,
  pageCount,
}) => {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <Button
        variant="outlined"
        size="small"
        disabled={currentPage <= 1}
        onClick={(e) => handlePageChange(e, currentPage - 1)}
      >
        Prev
      </Button>
      <Typography variant="body2">
        {currentPage} / {pageCount}
      </Typography>
      <Button
        variant="outlined"
        size="small"
        disabled={currentPage >= pageCount}
        onClick={(e) => handlePageChange(e, currentPage + 1)}
      >
        Next
      </Button>
    </div>
  );
};

export default CustomPagination;
