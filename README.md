# Clartus NextJS Template

## Usage
TBD

### Deployment to DEV

Deployment to our DEV cluster happens automatically. 

Please update your `helm_values.yaml` file by replacing `helloworld` by your service name. Make sure the service name is a valid domain name according to [RFC-1035](https://datatracker.ietf.org/doc/html/rfc1035).


After you push into the `main` branch, your service will be build and deployed automatically. It will be reachable under `<your_service_name>.dev.clartus.com`.