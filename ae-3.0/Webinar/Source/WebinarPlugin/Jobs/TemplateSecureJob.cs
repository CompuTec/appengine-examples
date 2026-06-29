namespace WebinarPlugin
{
    // Background job attribute that provides metadata such as JobId, JobName, and whether it emits a progress bar
    [BackgroundJob(JobId = "TemplateSecureJobID", JobName = "Long Lasting Job", EmitsProgressBar = true)]
    //Secure job means that this job is executedon the connection
    internal sealed class WebinarPluginOneTimeJob : SecureJob
    {
        // Logger instance to log information during job execution
        private readonly ILogger<WebinarPluginOneTimeJob> _logger;

        // Constructor that initializes the job with an invoker and a logger
        public WebinarPluginOneTimeJob(IAeJobInvoker aeJobInvoker, ILogger<WebinarPluginOneTimeJob> logger) : base(aeJobInvoker)
        {
            _logger = logger;
        }

        // The main method that gets called when the job is executed
        public override async Task Call()
        {
            // Create a measurement scope to log the execution time of this job
            using var measure = _logger.CreateMeasure();

            // Get required services
            var queryManager = GetService<QueryManager>();
            var progressBarService = GetService<IProgressBarService>();

            try
            {
                // Set the SQL command text to select all records from the OITM table
                queryManager.CommandText = "SELECT * FROM OITM";

                // Execute the query and get a recordset
                using var rs = queryManager.Execute();

                // Get the progress bar instance and start tracking progress
                var pb = progressBarService.GetProgressBar();
                pb.StartProgressBar("Long Lasting Job", rs.RecordCount);

                // Iterate over each record in the result set
                for (int i = 0; i < rs.RecordCount; i++)
                {
                    // Get the value of the "ItemCode" field for the current record
                    var itemCode = rs.GetValue<string>("ItemCode");

                    // Log the current item code
                    _logger.LogInformation("ItemCode:{itemCode}", itemCode);

                    // Simulate processing delay of 100 milliseconds
                    await Task.Delay(100);

                    // Move the progress bar to the next position
                    pb.NextPosition();

                    // Move to the next record in the result set
                    rs.MoveNext();
                }

                // Stop the progress bar after processing all records
                pb.Stop();
            }
            catch (Exception ex)
            {
                // Log any exceptions that occur during job execution
                _logger.LogError(ex, "An error occurred while executing the long lasting job.");
            }
        }
    }
}